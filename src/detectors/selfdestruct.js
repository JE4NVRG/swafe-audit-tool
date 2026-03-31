/**
 * Selfdestruct Detector
 * Detects potential issues with selfdestruct/SELFDESTRUCT
 */

export const selfdestructDetector = {
  id: 'SELFDESTRUCT-001',
  name: 'Selfdestruct Vulnerability',
  severity: 'critical',
  description: 'Contract can be destroyed, potentially locking funds or breaking dependencies',
  
  check(source, ast) {
    const findings = [];
    
    // Find selfdestruct usage (both old and new syntax)
    const destructPatterns = [
      /selfdestruct\s*\(/gi,
      /suicide\s*\(/gi, // deprecated but still used
    ];
    
    for (const pattern of destructPatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const context = this.getContext(source, match.index);
        
        // Check for access control
        const functionStart = this.findFunctionStart(source, match.index);
        const functionCode = source.slice(functionStart, match.index + 200);
        
        const hasAccessControl = /onlyOwner|onlyAdmin|auth|authorized|_checkRole/.test(functionCode);
        
        // Check if recipient is controlled
        const recipientMatch = source.slice(match.index).match(/selfdestruct\s*\(\s*([^)]+)\)/);
        const isRecipientControlled = recipientMatch && /msg\.sender|owner|admin/.test(recipientMatch[1]);
        
        findings.push({
          line,
          severity: hasAccessControl ? 'medium' : 'critical',
          message: `selfdestruct at line ${line}${!hasAccessControl ? ' without access control' : ''}`,
          code: match[0],
          recommendation: 'Ensure only authorized accounts can destroy contract and recipient address is validated'
        });
      }
    }
    
    return findings;
  },
  
  getLineNumber(source, index) {
    return source.slice(0, index).split('\n').length;
  },
  
  findFunctionStart(source, index) {
    let i = index;
    let braceCount = 0;
    
    while (i > 0) {
      if (source[i] === '}') braceCount++;
      if (source[i] === '{') {
        braceCount--;
        if (braceCount < 0) {
          // Found opening brace, now find function signature
          while (i > 0 && !/function\s+/.test(source.slice(Math.max(0, i - 20), i + 10))) {
            i--;
          }
          return Math.max(0, i - 20);
        }
      }
      i--;
    }
    
    return 0;
  },
  
  getContext(source, index) {
    const before = source.slice(Math.max(0, index - 500), index);
    const after = source.slice(index, Math.min(source.length, index + 500));
    return { before, after };
  }
};

export default selfdestructDetector;
