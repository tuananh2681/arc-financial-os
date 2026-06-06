// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./ArcToken.sol";

contract TokenFactory {
    event TokenCreated(address indexed owner, address tokenAddress, string name, string symbol, uint256 supply);

    function createToken(string memory name, string memory symbol, uint256 initialSupply) external returns (address) {
        ArcToken newToken = new ArcToken(name, symbol, initialSupply, msg.sender);
        emit TokenCreated(msg.sender, address(newToken), name, symbol, initialSupply);
        return address(newToken);
    }
}
