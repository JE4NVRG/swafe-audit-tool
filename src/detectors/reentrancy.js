/**
 * Reentrancy Attack Detector
 * Detects patterns vulnerable to reentrancy attacks
 */

export const reentrancyDetector = {
  id: 'REENTRANCY-001',
  name: 'Reentrancy Vulnerability',
  severity: 'critical',
  description: 'External calls before state changes can lead to reentrancy attacks',
  
  patterns: [
    // External call before state update
    /\.call\{value:.*\}\(.*\).*\n.*\[\s*\w+\s*\]\s*=.*;/gi,
    /\.transfer\(.*\).*\n.*balance.*=.*;/gi,
    /\.send\(.*\).*\n.*balance.*=.*;/gi,
    // Low-level call without checks
    /\.call\.\{value:/gi,
    // Multiple external calls
    /\.call\{value:.*\}\(.*\);.*\.call\{value:/gi,
  ],
  
  astPatterns: [
    // Function calls before assignments
    {
      type: 'FunctionCall',
      name: /call|transfer|send/,
      followedBy: 'Assignment'
    }
  ],
  
  check(source, ast) {
    const findings = [];
    
    // Check for external calls without reentrancy guards
    const externalCallRegex = /(\.call\{value:[^}]+\}|\.transfer\(|\.send\()([^)]+)\)/gi;
    const matches = source.matchAll(externalCallRegex);
    
    for (const match of matches) {
      const line = this.getLineNumber(source, match.index);
      const context = this.getContext(source, match.index);
      
      // Check if followed by state change
      const afterCall = source.slice(match.index + match[0].length, match.index + 500);
      const hasStateChangeAfter = /\w+\s*(\[.*\])?\s*=/.test(afterCall);
      const hasGuard = /nonReentrant|ReentrancyGuard/.test(context.before);
      
      if (hasStateChangeAfter && !hasGuard) {
        findings.push({
          line,
          column: this.getColumn(source, match.index),
          message: `External call at line ${line} may be vulnerable to reentrancy. State is modified after external call.`,
          code: match[0],
          recommendation: 'Use Checks-Effects-Interactions pattern or add ReentrancyGuard modifier'
        });
      }
    }
    
    return findings;
  },
  
  getLineNumber(source, index) {
    return source.slice(0, index).split('\n').length;
  },
  
  getColumn(source, index) {
    const lines = source.slice(0, index).split('\n');
    return lines[lines.length - 1].length + 1;
  },
  
  getContext(source, index) {
    const before = source.slice(Math.max(0, index - 500), index);
    const after = source.slice(index, Math.min(source.length, index + 500));
    return { before, after };
  }
};

export default reentrancyDetector;
