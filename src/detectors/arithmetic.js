/**
 * Arithmetic Vulnerability Detector
 * Detects integer overflow/underflow and unsafe math operations
 */

export const arithmeticDetector = {
  id: 'ARITH-001',
  name: 'Arithmetic Vulnerability',
  severity: 'high',
  description: 'Unsafe arithmetic operations without overflow/underflow protection',
  
  check(source, ast) {
    const findings = [];
    
    // Check Solidity version for built-in overflow protection
    const pragmaMatch = source.match(/pragma\s+solidity\s+([^;]+);/i);
    const hasSafeMath = pragmaMatch && this.versionGte(pragmaMatch[1], '0.8.0');
    
    // Patterns for unsafe arithmetic
    const unsafePatterns = [
      // Direct arithmetic without SafeMath (pre-0.8.0)
      { pattern: /(\w+)\s*\+\s*(\w+)/g, op: '+', needsCheck: !hasSafeMath },
      { pattern: /(\w+)\s*-\s*(\w+)/g, op: '-', needsCheck: !hasSafeMath },
      { pattern: /(\w+)\s*\*\s*(\w+)/g, op: '*', needsCheck: !hasSafeMath },
      { pattern: /(\w+)\s*\/\s*(\w+)/g, op: '/', needsCheck: false }, // Division is safe
    ];
    
    // Check for unchecked blocks (bypasses 0.8.0 protection)
    const uncheckedMatches = source.matchAll(/unchecked\s*\{/gi);
    for (const match of uncheckedMatches) {
      const line = this.getLineNumber(source, match.index);
      const blockEnd = this.findBlockEnd(source, match.index + match[0].length - 1);
      const blockContent = source.slice(match.index, blockEnd);
      
      // Check for arithmetic in unchecked block
      const arithmeticInBlock = /[\+\-\*]/.test(blockContent);
      
      if (arithmeticInBlock) {
        findings.push({
          line,
          severity: 'high',
          message: `Unchecked block at line ${line} bypasses overflow protection`,
          code: 'unchecked { ... }',
          recommendation: 'Remove unchecked or add manual overflow checks'
        });
      }
    }
    
    // Check for division by zero
    const divMatches = source.matchAll(/\/\s*([^\s;]+)/g);
    for (const match of divMatches) {
      const line = this.getLineNumber(source, match.index);
      const context = this.getContext(source, match.index);
      
      // Check if there's a zero check before
      const hasZeroCheck = /require\s*\([^)]*\>\s*0|!=\s*0|>\s*0\)/.test(context.before);
      
      if (!hasZeroCheck && !/10\*\*\d+/.test(match[1])) {
        findings.push({
          line,
          severity: 'medium',
          message: `Potential division by zero at line ${line}`,
          code: `/ ${match[1]}`,
          recommendation: 'Add require(divisor > 0) check before division'
        });
      }
    }
    
    // Check for unsafe casting
    const castMatches = source.matchAll(/(uint\d+|int\d+)\s*\(\s*([^)]+)\)/g);
    for (const match of castMatches) {
      const line = this.getLineNumber(source, match.index);
      const targetType = match[1];
      const sourceExpr = match[2];
      
      // Check if casting from larger to smaller type
      const sourceBits = this.getTypeBits(sourceExpr, source);
      const targetBits = parseInt(targetType.match(/\d+/)[0]);
      
      if (sourceBits > targetBits) {
        findings.push({
          line,
          severity: 'medium',
          message: `Unsafe downcast from ${sourceBits} bits to ${targetBits} bits at line ${line}`,
          code: match[0],
          recommendation: 'Use OpenZeppelin SafeCast library'
        });
      }
    }
    
    return findings;
  },
  
  versionGte(versionStr, target) {
    const clean = versionStr.replace(/[^0-9.]/g, '');
    const parts = clean.split('.').map(Number);
    const targetParts = target.split('.').map(Number);
    
    for (let i = 0; i < Math.max(parts.length, targetParts.length); i++) {
      const a = parts[i] || 0;
      const b = targetParts[i] || 0;
      if (a > b) return true;
      if (a < b) return false;
    }
    return true;
  },
  
  getLineNumber(source, index) {
    return source.slice(0, index).split('\n').length;
  },
  
  findBlockEnd(source, startIndex) {
    let braceCount = 1;
    let i = startIndex;
    
    while (i < source.length && braceCount > 0) {
      if (source[i] === '{') braceCount++;
      else if (source[i] === '}') braceCount--;
      i++;
    }
    
    return i;
  },
  
  getContext(source, index) {
    const before = source.slice(Math.max(0, index - 500), index);
    const after = source.slice(index, Math.min(source.length, index + 500));
    return { before, after };
  },
  
  getTypeBits(expr, source) {
    // Simple heuristic - check if variable is declared with type
    const varMatch = source.match(new RegExp(`(uint|int)(\\d+)\\s+${expr}\\b`));
    if (varMatch) {
      return parseInt(varMatch[2]);
    }
    // Default assumption for expressions
    return 256;
  }
};

export default arithmeticDetector;
