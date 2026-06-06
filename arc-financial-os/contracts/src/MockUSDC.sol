// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "forge-std/interfaces/IERC20.sol";

// For Foundry compatibility without OpenZeppelin installed yet,
// we will implement a basic ERC20 for MockUSDC and ArcToken.
// Or actually we can assume OpenZeppelin will be installed when the user runs forge install.
// Let's write standard OZ-based contracts.

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MockUSDC is ERC20 {
    constructor() ERC20("Mock USDC", "USDC") {
        _mint(msg.sender, 1000000 * 10**18); // 1 million USDC
    }

    // Faucet function for testing
    function mint(address to, uint256 amount) public {
        _mint(to, amount);
    }
}
