/**
 * Timestamp Dependence Detector
 * Detects reliance on block.timestamp for critical operations
 */

export const timestampDetector = {
  id: 'TIME-001',
  name: 'Timestamp Dependence',
  severity: 'medium',
  description: 'Contract relies on block.timestamp which can be manipulated by miners',
  
  check(source, ast) {
    const findings = [];
    
    // Patterns for timestamp dependence
    const timestampPatterns = [
      { pattern: /block\.timestamp/g, name: 'block.timestamp' },
      { pattern: /now\b(?!\s*=)/g, name: 'now (deprecated)' },
    ];
    
    for (const { pattern, name } of timestampPatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const context = this.getContext(source, match.index);
        
        // Check if used in critical operations
        const isCritical = /if\s*\([^)]*block\.timestamp|now[^)]*\)|require\s*\([^)]*block\.timestamp|now[^)]*\)/.test(context.after.slice(0, 200));
        const isRandomness = /random|entropy|seed/.test(context.before + context.after);
        
        if (isCritical || isRandomness) {
          findings.push({
            line,
            severity: isRandomness ? 'high' : 'medium',
            message: `${name} used at line ${line}${isRandomness ? ' for randomness (predictable)' : ' in critical condition'}`,
            code: match[0],
            recommendation: isRandomness 
              ? 'Use Chainlink VRF or commit-reveal scheme for randomness'
              : 'Consider using block.number instead, or accept ±15 second variance'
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

export default timestampDetector;
