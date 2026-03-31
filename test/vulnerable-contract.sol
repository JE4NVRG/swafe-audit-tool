// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract VulnerableToken {
    mapping(address => uint256) public balances;
    mapping(address => mapping(address => uint256)) public allowance;
    uint256 public totalSupply;
    address public owner;
    
    constructor() {
        owner = msg.sender;
        totalSupply = 1000000 * 10**18;
        balances[msg.sender] = totalSupply;
    }
    
    // VULNERABLE: No access control on mint
    function mint(address to, uint256 amount) external {
        totalSupply += amount;
        balances[to] += amount;
    }
    
    // VULNERABLE: Reentrancy - external call before state change
    function withdraw() external {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No balance");
        
        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");
        
        balances[msg.sender] = 0; // State change after external call
    }
    
    // VULNERABLE: Unchecked transfer
    function transferUnchecked(address to, uint256 amount) external {
        balances[msg.sender] -= amount;
        balances[to] += amount;
        
        // No check for return value
        to.call{value: amount}("");
    }
    
    // VULNERABLE: tx.origin
    function transferWithOrigin(address to, uint256 amount) external {
        require(tx.origin == owner, "Not owner");
        balances[msg.sender] -= amount;
        balances[to] += amount;
    }
    
    // VULNERABLE: Unchecked block
    function unsafeMath(uint256 a, uint256 b) external pure returns (uint256) {
        unchecked {
            return a + b;
        }
    }
    
    // VULNERABLE: Division by zero
    function calculateShare(uint256 amount, uint256 divisor) external pure returns (uint256) {
        return amount / divisor;
    }
    
    // VULNERABLE: DoS with unbounded loop
    address[] public users;
    function distributeRewards() external {
        for (uint i = 0; i < users.length; i++) {
            (bool success, ) = users[i].call{value: 1 ether}("");
            require(success, "Transfer failed");
        }
    }
    
    // VULNERABLE: Selfdestruct without proper checks
    function destroy() external {
        selfdestruct(payable(msg.sender));
    }
}
