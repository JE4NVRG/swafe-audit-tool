/**
 * Unchecked External Calls Detector
 * Detects low-level calls whose return values are not checked
 */

export const uncheckedCallsDetector = {
  id: 'CALL-001',
  name: 'Unchecked External Call',
  severity: 'high',
  description: 'External call return values are not checked',
  
  check(source, ast) {
    const findings = [];
    
    // Patterns for low-level calls
    const callPatterns = [
      { pattern: /\.call\.value\([^)]+\)/gi, name: 'call with value' },
      { pattern: /\.call\s*\{/gi, name: 'call' },
      { pattern: /\.delegatecall\s*\{/gi, name: 'delegatecall' },
      { pattern: /\.staticcall\s*\{/gi, name: 'staticcall' },
      { pattern: /\.send\s*\(/gi, name: 'send' },
    ];
    
    for (const { pattern, name } of callPatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const context = this.getContext(source, match.index);
        
        // Check if return value is used
        const hasSuccessCheck = /\(\s*bool\s+\w+\s*,/.test(context.before.slice(-100)) ||
                               /require\s*\(/.test(context.after.slice(0, 200)) ||
                               /if\s*\(\s*!/.test(context.after.slice(0, 200)) ||
                               /if\s*\(\s*\w+\s*\)/.test(context.after.slice(0, 200)) ||
                               /\w+\s*=/.test(context.before.slice(-50));
        
        if (!hasSuccessCheck) {
          findings.push({
            line,
            severity: name === 'send' ? 'high' : 'medium',
            message: `Unchecked ${name} at line ${line}. Return value must be checked`,
            code: match[0],
            recommendation: name === 'send' 
              ? 'Use call instead of send and check return value'
              : 'Check return value: (bool success, ) = addr.call{...}(...); require(success);'
          });
        }
      }
    }
    
    // Check for raw call without success check
    const rawCallMatches = source.matchAll(/call\s*\(\s*[^)]+\)/gi);
    for (const match of rawCallMatches) {
      const line = this.getLineNumber(source, match.index);
      const context = this.getContext(source, match.index);
      
      const hasCheck = /require\s*\(|if\s*\(|assert\s*\(/.test(context.after.slice(0, 300));
      
      if (!hasCheck) {
        findings.push({
          line,
          severity: 'medium',
          message: `Raw call at line ${line} may be unchecked`,
          code: match[0],
          recommendation: 'Always check return value of external calls'
        });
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

export default uncheckedCallsDetector;
