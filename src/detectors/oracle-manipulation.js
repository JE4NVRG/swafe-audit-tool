/**
 * Oracle Manipulation Detector
 * Detects potential oracle manipulation vulnerabilities
 */

export const oracleManipulationDetector = {
  id: 'ORACLE-001',
  name: 'Oracle Manipulation',
  severity: 'high',
  description: 'Price or data from oracle may be manipulable',
  
  check(source, ast) {
    const findings = [];
    
    // Check for common oracle patterns
    const oraclePatterns = [
      { pattern: /getPrice\s*\(/gi, name: 'getPrice' },
      { pattern: /latestRoundData\s*\(/gi, name: 'Chainlink latestRoundData' },
      { pattern: /latestAnswer\s*\(/gi, name: 'Chainlink latestAnswer (deprecated)' },
      { pattern: /consult\s*\(/gi, name: 'TWAP consult' },
      { pattern: /observe\s*\(/gi, name: 'Uniswap V3 observe' },
      { pattern: /slot0\s*\(/gi, name: 'Uniswap V3 slot0 (instant price)' },
    ];
    
    for (const { pattern, name } of oraclePatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const context = this.getContext(source, match.index);
        
        // Check for staleness check
        const hasStalenessCheck = /updatedAt|roundId|answeredInRound|require\s*\([^)]*\>\s*0/.test(context.after.slice(0, 300));
        
        // Check for TWAP/minimum duration
        const hasTWAP = /period|secondsAgo|twap|time.*weight/.test(context.before.slice(-500) + context.after.slice(0, 500));
        
        // Check for price bounds
        const hasBoundsCheck = /minPrice|maxPrice|require.*price.*>|require.*price.*</.test(context.after.slice(0, 500));
        
        if (name.includes('slot0') && !hasTWAP) {
          findings.push({
            line,
            severity: 'critical',
            message: `Using ${name} at line ${line} without TWAP - vulnerable to flash loan attacks`,
            code: match[0],
            recommendation: 'Use TWAP (time-weighted average price) instead of instant price'
          });
        } else if (!hasStalenessCheck && name.includes('Chainlink')) {
          findings.push({
            line,
            severity: 'high',
            message: `${name} at line ${line} may return stale data`,
            code: match[0],
            recommendation: 'Check updatedAt timestamp and validate round data'
          });
        } else if (!hasBoundsCheck && /Price|Answer/.test(name)) {
          findings.push({
            line,
            severity: 'medium',
            message: `Price from ${name} at line ${line} not validated against bounds`,
            code: match[0],
            recommendation: 'Add min/max price checks to prevent extreme price manipulation'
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

export default oracleManipulationDetector;
