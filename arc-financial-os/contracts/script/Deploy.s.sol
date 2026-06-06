// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/MockUSDC.sol";
import "../src/Vault.sol";
import "../src/TokenFactory.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        // 1. Deploy MockUSDC
        MockUSDC usdc = new MockUSDC();
        console.log("MockUSDC deployed to:", address(usdc));

        // 2. Deploy Vault
        Vault vault = new Vault();
        console.log("Vault deployed to:", address(vault));

        // 3. Deploy TokenFactory
        TokenFactory factory = new TokenFactory();
        console.log("TokenFactory deployed to:", address(factory));

        vm.stopBroadcast();
    }
}
