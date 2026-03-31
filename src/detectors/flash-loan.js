/**
 * Flash Loan Attack Detector
 * Detects patterns vulnerable to flash loan manipulation
 */

export const flashLoanDetector = {
  id: 'FLASH-001',
  name: 'Flash Loan Vulnerability',
  severity: 'high',
  description: 'Contract logic may be manipulable via flash loans',
  
  check(source, ast) {
    const findings = [];
    
    // Check for price-dependent operations
    const priceDependentPatterns = [
      { pattern: /balanceOf\s*\([^)]*\)\s*\/\s*totalSupply/gi, name: 'share calculation' },
      { pattern: /getPrice\s*\(|\.price\s*\(/gi, name: 'price dependency' },
      { pattern: /balance\s*\*\s*\w+Price|price\s*\*\s*balance/gi, name: 'price * balance' },
    ];
    
    for (const { pattern, name } of priceDependentPatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const context = this.getContext(source, match.index);
        
        // Check if used in critical operation
        const isCritical = /mint|burn|deposit|withdraw|liquidate|borrow|repay/.test(context.before.slice(-500) + context.after.slice(0, 500));
        
        // Check for TWAP
        const hasTWAP = /TWAP|twap|time.*weight|period/.test(context.before.slice(-1000) + context.after.slice(0, 500));
        
        if (isCritical && !hasTWAP) {
          findings.push({
            line,
            severity: 'high',
            message: `Price-dependent ${name} at line ${line} in critical operation - flash loan risk`,
            code: match[0],
            recommendation: 'Use TWAP/oracle with staleness check, or add deposit delay/cooldown period'
          });
        }
      }
    }
    
    // Check for single-block price dependence
    const singleBlockPatterns = [
      { pattern: /block\.number|block\.timestamp/g, name: 'block data' },
    ];
    
    for (const { pattern, name } of singleBlockPatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const context = this.getContext(source, match.index);
        
        // Check if used in price/oracle context
        const isPriceRelated = /price|oracle|rate|exchange|swap/.test(context.before.slice(-300) + context.after.slice(0, 300));
        
        if (isPriceRelated) {
          findings.push({
            line,
            severity: 'medium',
            message: `Block data at line ${line} used in price-related logic - manipulable in single block`,
            code: match[0],
            recommendation: 'Use multi-block TWAP or require minimum time between operations'
          });
        }
      }
    }
    
    return findings;
  },
  
  getLineNumber(source, index) {
    return source.slice(0, index).split('\n').length;
  },
  
  getContext(source, index) {
    const before = source.slice(Math.max(0, index - 500), index);
    const after = source.slice(index, Math.min(source.length, index + 500));
    return { before, after };
  }
};

export default flashLoanDetector;
