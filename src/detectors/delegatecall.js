/**
 * Delegatecall Vulnerability Detector
 * Detects unsafe delegatecall usage
 */

export const delegatecallDetector = {
  id: 'DELEGATE-001',
  name: 'Unsafe Delegatecall',
  severity: 'critical',
  description: 'Delegatecall can lead to storage collision and code execution vulnerabilities',
  
  check(source, ast) {
    const findings = [];
    
    // Find delegatecall usage
    const delegateMatches = source.matchAll(/\.delegatecall/gi);
    
    for (const match of delegateMatches) {
      const line = this.getLineNumber(source, match.index);
      const context = this.getContext(source, match.index);
      
      // Check for address validation
      const hasAddressCheck = /require\s*\([^)]*!=\s*address\s*\(\s*0\s*\)|zeroAddress|isContract/.test(context.before.slice(-300));
      
      // Check for proxy pattern (common legitimate use)
      const isProxyPattern = /implementation|proxy|upgradeable|_delegate/.test(context.before.slice(-500) + context.after.slice(0, 500));
      
      // Check for return value handling
      const hasReturnCheck = /\(\s*bool\s+\w+\s*,/.test(context.before.slice(-100)) ||
                            /require\s*\(|if\s*\(/.test(context.after.slice(0, 200));
      
      if (!hasAddressCheck && !isProxyPattern) {
        findings.push({
          line,
          severity: 'critical',
          message: `Unsafe delegatecall at line ${line} without address validation`,
          code: match[0],
          recommendation: 'Validate target address is not zero and is a contract'
        });
      }
      
      if (!hasReturnCheck) {
        findings.push({
          line,
          severity: 'high',
          message: `Delegatecall at line ${line} return value not checked`,
          code: match[0],
          recommendation: 'Always check delegatecall return value: (bool success, ) = addr.delegatecall(...); require(success);'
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

export default delegatecallDetector;
