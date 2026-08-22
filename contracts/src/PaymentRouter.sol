// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract PaymentRouter is Ownable, ReentrancyGuard {
    enum PaymentKind { Gift, Tip, Split }

    struct Payment {
        address from;
        address to;
        uint256 amount;
        string note;
        PaymentKind kind;
        bool claimed;
        uint256 createdAt;
    }

    Payment[] public payments;
    mapping(address => uint256) public pendingClaimable;

    event PaymentSent(uint256 indexed id, address indexed from, address indexed to, uint256 amount, string note);
    event GiftClaimed(uint256 indexed id, address indexed claimant);
    event TipReceived(uint256 indexed id, address indexed from, address indexed to, uint256 amount);
    event SplitExecuted(uint256 indexed id, address indexed from, address[] recipients, uint256[] amounts);

    constructor() Ownable(msg.sender) {}

    function sendGift(address to, uint256 amount, string calldata note) external payable nonReentrant {
        require(amount > 0, "Amount must be > 0");
        require(msg.value == amount, "Value mismatch");
        require(to != address(0), "Invalid recipient");
        require(to != msg.sender, "Cannot send to self");

        uint256 paymentId = payments.length;
        payments.push(Payment({
            from: msg.sender,
            to: to,
            amount: amount,
            note: note,
            kind: PaymentKind.Gift,
            claimed: false,
            createdAt: block.timestamp
        }));

        // Transfer directly to recipient
        (bool sent, ) = to.call{value: amount}("");
        require(sent, "Transfer failed");

        emit PaymentSent(paymentId, msg.sender, to, amount, note);
    }

    function tipCreator(address to, uint256 amount) external payable nonReentrant {
        require(amount > 0, "Amount must be > 0");
        require(msg.value == amount, "Value mismatch");
        require(to != address(0), "Invalid recipient");
        require(to != msg.sender, "Cannot tip self");

        uint256 paymentId = payments.length;
        payments.push(Payment({
            from: msg.sender,
            to: to,
            amount: amount,
            note: "Tip",
            kind: PaymentKind.Tip,
            claimed: true, // Tips are auto-claimed
            createdAt: block.timestamp
        }));

        (bool sent, ) = to.call{value: amount}("");
        require(sent, "Transfer failed");

        emit TipReceived(paymentId, msg.sender, to, amount);
    }

    function splitBill(address[] calldata recipients, uint256[] calldata amounts) external payable nonReentrant {
        require(recipients.length == amounts.length, "Length mismatch");
        require(recipients.length > 0, "No recipients");

        uint256 total = 0;
        for (uint256 i = 0; i < recipients.length; i++) {
            require(amounts[i] > 0, "Amount must be > 0");
            require(recipients[i] != address(0), "Invalid recipient");
            require(recipients[i] != msg.sender, "Cannot include self");
            total += amounts[i];
        }
        require(msg.value == total, "Value mismatch");

        uint256 paymentId = payments.length;
        payments.push(Payment({
            from: msg.sender,
            to: address(0), // Multiple recipients
            amount: total,
            note: "Split bill",
            kind: PaymentKind.Split,
            claimed: true,
            createdAt: block.timestamp
        }));

        for (uint256 i = 0; i < recipients.length; i++) {
            (bool sent, ) = recipients[i].call{value: amounts[i]}("");
            require(sent, "Transfer failed");
        }

        emit SplitExecuted(paymentId, msg.sender, recipients, amounts);
    }

    function claim(uint256 paymentId) external nonReentrant {
        require(paymentId < payments.length, "Invalid payment ID");
        Payment storage payment = payments[paymentId];
        require(!payment.claimed, "Already claimed");
        require(payment.kind == PaymentKind.Gift, "Only gifts can be claimed");
        require(msg.sender == payment.to, "Not your payment");

        payment.claimed = true;

        (bool sent, ) = payment.to.call{value: payment.amount}("");
        require(sent, "Transfer failed");

        emit GiftClaimed(paymentId, msg.sender);
    }

    function getPayment(uint256 paymentId) external view returns (
        address from,
        address to,
        uint256 amount,
        string memory note,
        uint8 kind,
        bool claimed,
        uint256 createdAt
    ) {
        require(paymentId < payments.length, "Invalid payment ID");
        Payment storage p = payments[paymentId];
        return (p.from, p.to, p.amount, p.note, uint8(p.kind), p.claimed, p.createdAt);
    }

    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }

    function emergencyWithdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}