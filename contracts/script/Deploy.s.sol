// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script, console} from "forge-std/Script.sol";
import {MockUSDC} from "../src/MockUSDC.sol";
import {SocialRegistry} from "../src/SocialRegistry.sol";
import {PaymentRouter} from "../src/PaymentRouter.sol";

contract DeployScript is Script {
    // CreateX factory address (canonical on Monad)
    address constant CREATE_X = 0xba5Ed099633D3B313e4D5F7bdc1305d3c28ba5Ed;

    function run() external {
        vm.startBroadcast();

        // Deploy MockUSDC
        bytes memory mockUSDCBytecode = type(MockUSDC).creationCode;
        bytes32 mockUSDCsalt = keccak256("MockUSDC_DEPLOY_SALT_2024");
        address mockUSDCAddress = _deployCreateX(mockUSDCBytecode, mockUSDCsalt);
        MockUSDC mockUSDC = MockUSDC(mockUSDCAddress);
        console.log("MockUSDC deployed at:", mockUSDCAddress);

        // Deploy SocialRegistry
        bytes memory socialRegistryBytecode = type(SocialRegistry).creationCode;
        bytes32 socialRegistrySalt = keccak256("SocialRegistry_DEPLOY_SALT_2024");
        address socialRegistryAddress = _deployCreateX(socialRegistryBytecode, socialRegistrySalt);
        SocialRegistry socialRegistry = SocialRegistry(socialRegistryAddress);
        console.log("SocialRegistry deployed at:", socialRegistryAddress);

        // Deploy PaymentRouter
        bytes memory paymentRouterBytecode = type(PaymentRouter).creationCode;
        bytes32 paymentRouterSalt = keccak256("PaymentRouter_DEPLOY_SALT_2024");
        address paymentRouterAddress = _deployCreateX(paymentRouterBytecode, paymentRouterSalt);
        PaymentRouter paymentRouter = PaymentRouter(paymentRouterAddress);
        console.log("PaymentRouter deployed at:", paymentRouterAddress);

        vm.stopBroadcast();

        // Summary
        console.log("\n=== DEPLOYMENT SUMMARY ===");
        console.log("MockUSDC:", mockUSDCAddress);
        console.log("SocialRegistry:", socialRegistryAddress);
        console.log("PaymentRouter:", paymentRouterAddress);
        console.log("============================\n");
    }

    function _deployCreateX(bytes memory bytecode, bytes32 salt) internal returns (address) {
        address deployer;
        assembly {
            deployer := create2(0, add(bytecode, 0x20), mload(bytecode), salt)
        }
        // Using CreateX factory
        (bool success, bytes memory result) = CREATE_X.call(
            abi.encodeWithSelector(bytes4(keccak256("deployCreate2(bytes32,bytes)")), salt, bytecode)
        );
        require(success, "CreateX deployment failed");
        return abi.decode(result, (address));
    }
}