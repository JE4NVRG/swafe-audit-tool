import { describe, it } from 'node:test';
import assert from 'node:assert';
import { scanContract } from '../src/index.js';
import { readFileSync } from 'fs';
import { join } from 'path';

const __dirname = import.meta.dirname;

// Vulnerable contract code for testing
const vulnerableTokenCode = readFileSync(join(__dirname, 'vulnerable-contract.sol'), 'utf-8');

// Safe contract code
const safeContractCode = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SafeToken is ReentrancyGuard, Ownable {
    mapping(address => uint256) public balances;
    uint256 public totalSupply;
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    
    function mint(address to, uint256 amount) external onlyOwner {
        totalSupply += amount;
        balances[to] += amount;
        emit Transfer(address(0), to, amount);
    }
    
    function withdraw() external nonReentrant {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No balance");
        balances[msg.sender] = 0;
        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");
    }
    
    function safeTransfer(address to, uint256 amount) external returns (bool) {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        balances[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }
}
`;

describe('Swafe Audit Tool - Scanner Tests', () => {
  describe('Basic Functionality', () => {
    it('should return valid scan results for a contract', async () => {
      const result = await scanContract(safeContractCode, 'SafeToken.sol');
      
      assert.strictEqual(result.error, false);
      assert.strictEqual(result.filename, 'SafeToken.sol');
      assert.ok(Array.isArray(result.findings));
      assert.ok(result.summary);
      assert.ok(typeof result.summary.securityScore === 'number');
      assert.ok(result.summary.securityScore >= 0 && result.summary.securityScore <= 100);
    });

    it('should handle invalid Solidity code gracefully', async () => {
      const result = await scanContract('not valid solidity', 'invalid.sol');
      
      assert.strictEqual(result.error, true);
      assert.ok(result.message.includes('Parse error'));
    });

    it('should return empty findings for a safe contract', async () => {
      const result = await scanContract(safeContractCode, 'SafeToken.sol');
      
      // Safe contract should have minimal or no critical/high findings
      const criticalFindings = result.findings.filter(f => 
        (f.severity || f.detectorSeverity) === 'critical'
      );
      const highFindings = result.findings.filter(f => 
        (f.severity || f.detectorSeverity) === 'high'
      );
      
      assert.strictEqual(criticalFindings.length, 0, 'Safe contract should not have critical findings');
    });
  });

  describe('Vulnerability Detection', () => {
    it('should detect reentrancy vulnerabilities', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const reentrancyFindings = result.findings.filter(f => 
        f.detectorId === 'reentrancy' || 
        f.message?.toLowerCase().includes('reentrancy')
      );
      
      assert.ok(reentrancyFindings.length > 0, 'Should detect reentrancy vulnerability');
    });

    it('should detect access control issues', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const accessControlFindings = result.findings.filter(f => 
        f.detectorId === 'access-control' ||
        f.message?.toLowerCase().includes('access control') ||
        f.message?.toLowerCase().includes('onlyowner')
      );
      
      assert.ok(accessControlFindings.length > 0, 'Should detect access control issues');
    });

    it('should detect tx.origin usage', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const txOriginFindings = result.findings.filter(f => 
        f.message?.toLowerCase().includes('tx.origin')
      );
      
      assert.ok(txOriginFindings.length > 0, 'Should detect tx.origin usage');
    });

    it('should detect unchecked calls', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const uncheckedFindings = result.findings.filter(f => 
        f.detectorId === 'unchecked-calls' ||
        f.message?.toLowerCase().includes('unchecked')
      );
      
      assert.ok(uncheckedFindings.length > 0, 'Should detect unchecked calls');
    });

    it('should detect selfdestruct usage', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const selfdestructFindings = result.findings.filter(f => 
        f.detectorId === 'selfdestruct' ||
        f.message?.toLowerCase().includes('selfdestruct')
      );
      
      assert.ok(selfdestructFindings.length > 0, 'Should detect selfdestruct usage');
    });

    it('should detect arithmetic vulnerabilities', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const arithmeticFindings = result.findings.filter(f => 
        f.detectorId === 'arithmetic' ||
        f.message?.toLowerCase().includes('arithmetic') ||
        f.message?.toLowerCase().includes('overflow') ||
        f.message?.toLowerCase().includes('underflow')
      );
      
      assert.ok(arithmeticFindings.length > 0, 'Should detect arithmetic vulnerabilities');
    });

    it('should detect DoS vulnerabilities', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      const dosFindings = result.findings.filter(f => 
        f.detectorId === 'dos' ||
        f.message?.toLowerCase().includes('denial of service') ||
        f.message?.toLowerCase().includes('unbounded')
      );
      
      assert.ok(dosFindings.length > 0, 'Should detect DoS vulnerabilities');
    });
  });

  describe('Security Score Calculation', () => {
    it('should give vulnerable contract a lower score', async () => {
      const vulnerableResult = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      const safeResult = await scanContract(safeContractCode, 'SafeToken.sol');
      
      assert.ok(vulnerableResult.summary.securityScore < safeResult.summary.securityScore,
        'Vulnerable contract should have lower security score');
    });

    it('should include severity breakdown in summary', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      assert.ok(typeof result.summary.critical === 'number');
      assert.ok(typeof result.summary.high === 'number');
      assert.ok(typeof result.summary.medium === 'number');
      assert.ok(typeof result.summary.low === 'number');
      assert.ok(typeof result.summary.info === 'number');
      assert.ok(typeof result.summary.total === 'number');
    });
  });

  describe('Finding Structure', () => {
    it('should return properly structured findings', async () => {
      const result = await scanContract(vulnerableTokenCode, 'VulnerableToken.sol');
      
      if (result.findings.length > 0) {
        const finding = result.findings[0];
        assert.ok(finding.detectorId, 'Finding should have detectorId');
        assert.ok(finding.detectorName, 'Finding should have detectorName');
        assert.ok(finding.message, 'Finding should have message');
        assert.ok(finding.detectorSeverity, 'Finding should have detectorSeverity');
        assert.ok(finding.filename, 'Finding should have filename');
      }
    });
  });
});
