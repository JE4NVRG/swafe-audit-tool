/**
 * Access Control Detector
 * Detects missing or weak access control patterns
 */

export const accessControlDetector = {
  id: 'ACCESS-001',
  name: 'Missing Access Control',
  severity: 'critical',
  description: 'Critical functions lack proper access control',
  
  check(source, ast) {
    const findings = [];
    
    // Critical function patterns
    const criticalPatterns = [
      { pattern: /function\s+(mint|burn|transferOwnership|renounceOwnership|pause|unpause|upgrade|set[A-Z]\w+)\s*\(/gi, type: 'critical' },
      { pattern: /function\s+(withdraw|transfer|execute|call|delegatecall)\s*\(/gi, type: 'high' },
      { pattern: /function\s+(set[A-Z]\w*|update[A-Z]\w*|change[A-Z]\w*)\s*\(/gi, type: 'medium' }
    ];
    
    for (const { pattern, type } of criticalPatterns) {
      const matches = source.matchAll(pattern);
      
      for (const match of matches) {
        const line = this.getLineNumber(source, match.index);
        const functionEnd = this.findFunctionEnd(source, match.index);
        const functionBody = source.slice(match.index, functionEnd);
        
        // Check for access control modifiers
        const hasModifier = /\b(onlyOwner|onlyAdmin|auth|authorized|require\s*\(\s*msg\.sender|_checkRole|hasRole)\b/.test(functionBody);
        const hasInternal = /\binternal\b/.test(source.slice(match.index, match.index + 200));
        const hasPrivate = /\bprivate\b/.test(source.slice(match.index, match.index + 200));
        
        if (!hasModifier && !hasInternal && !hasPrivate) {
          findings.push({
            line,
            severity: type,
            message: `Function '${match[1]}' at line ${line} lacks access control`,
            code: match[0].replace('function ', '').replace('(', ''),
            recommendation: type === 'critical' 
              ? 'Add onlyOwner or custom access control modifier'
              : 'Consider adding access control for sensitive operations'
          });
        }
      }
    }
    
    // Check for tx.origin usage (insecure)
    const txOriginMatches = source.matchAll(/tx\.origin/gi);
    for (const match of txOriginMatches) {
      const line = this.getLineNumber(source, match.index);
      findings.push({
        line,
        severity: 'high',
        message: `tx.origin used at line ${line} - vulnerable to phishing attacks`,
        code: 'tx.origin',
        recommendation: 'Use msg.sender instead of tx.origin for authentication'
      });
    }
    
    return findings;
  },
  
  getLineNumber(source, index) {
    return source.slice(0, index).split('\n').length;
  },
  
  findFunctionEnd(source, startIndex) {
    let braceCount = 0;
    let foundFirstBrace = false;
    let i = startIndex;
    
    while (i < source.length) {
      if (source[i] === '{') {
        braceCount++;
        foundFirstBrace = true;
      } else if (source[i] === '}') {
        braceCount--;
        if (foundFirstBrace && braceCount === 0) {
          return i + 1;
        }
      }
      i++;
    }
    
    return source.length;
  }
};

export default accessControlDetector;
