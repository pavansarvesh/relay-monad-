// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract SocialRegistry is Ownable {
    mapping(string => address) public handleToAddress;
    mapping(address => string) public addressToHandle;

    event UserRegistered(string indexed handle, address indexed user);
    event HandleUpdated(string indexed oldHandle, string indexed newHandle, address indexed user);

    constructor() Ownable(msg.sender) {}

    function register(string calldata handle) external {
        require(bytes(handle).length >= 3, "Handle too short");
        require(bytes(handle).length <= 32, "Handle too long");
        require(handleToAddress[handle] == address(0), "Handle taken");
        require(bytes(addressToHandle[msg.sender]).length == 0, "Already registered");

        handleToAddress[handle] = msg.sender;
        addressToHandle[msg.sender] = handle;

        emit UserRegistered(handle, msg.sender);
    }

    function resolve(string calldata handle) external view returns (address) {
        return handleToAddress[handle];
    }

    function setHandle(string calldata newHandle) external {
        require(bytes(newHandle).length >= 3, "Handle too short");
        require(bytes(newHandle).length <= 32, "Handle too long");
        require(handleToAddress[newHandle] == address(0), "Handle taken");

        string memory oldHandle = addressToHandle[msg.sender];
        require(bytes(oldHandle).length != 0, "Not registered");

        delete handleToAddress[oldHandle];
        handleToAddress[newHandle] = msg.sender;
        addressToHandle[msg.sender] = newHandle;

        emit HandleUpdated(oldHandle, newHandle, msg.sender);
    }

    function getHandle(address user) external view returns (string memory) {
        return addressToHandle[user];
    }
}