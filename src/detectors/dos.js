/**
 * DoS (Denial of Service) Detector
 * Detects patterns that could lead to DoS attacks
 */

export const dosDetector = {
  id: 'dos',
  name: 'Denial of Service',
  severity: 'medium',
  description: 'Contract may be vulnerable to DoS via gas exhaustion or other means',
  
  check(source, ast) {
    const findings = [];
    
    // Walk AST to find ForStatement, WhileStatement, DoWhileStatement
    this.walkAST(ast, (node) => {
      if (node.type === 'ForStatement' || node.type === 'WhileStatement' || node.type === 'DoWhileStatement') {
        const line = node.loc?.start?.line || 1;
        
        // Check if condition involves array.length
        const hasArrayLength = this.hasArrayLengthCondition(node);
        
        // Check for external calls in loop body
        const hasExternalCall = this.hasExternalCallInNode(node);
        
        // Check for state changes in loop
        const hasStateChange = this.hasStateChangeInNode(node);
        
        if (hasArrayLength && (hasExternalCall || hasStateChange)) {
          findings.push({
            line,
            severity: hasExternalCall ? 'high' : 'medium',
            message: `Unbounded ${node.type.replace('Statement', '').toLowerCase()} loop at line ${line} iterating over dynamic array${hasExternalCall ? ' with external calls' : ''}`,
            code: this.getNodeCode(source, node),
            recommendation: hasExternalCall 
              ? 'Use pull over push pattern: let users withdraw instead of sending'
              : 'Add pagination or limit array size'
          });
        }
      }
      
      // Check for require with external call
      if (node.type === 'FunctionCall' && 
          node.expression?.type === 'Identifier' && 
          node.expression?.name === 'require') {
        const hasExternalInRequire = this.hasExternalCallInNode(node);
        if (hasExternalInRequire) {
          findings.push({
            line: node.loc?.start?.line || 1,
            severity: 'high',
            message: `require with external call at line ${node.loc?.start?.line} - caller can force revert`,
            code: this.getNodeCode(source, node),
            recommendation: 'Separate check from effect: use if/else or pull pattern'
          });
        }
      }
    });
    
    // Also check source for patterns that AST might miss
    const unboundedLoopPattern = /for\s*\(\s*(?:uint\d*\s+)?\w+\s+\w+\s*=\s*0;\s*\w+\s*<\s*\w+\.length/gi;
    const matches = source.matchAll(unboundedLoopPattern);
    for (const match of matches) {
      const line = source.slice(0, match.index).split('\n').length;
      // Check if not already found
      if (!findings.some(f => f.line === line && f.message.includes('Unbounded'))) {
        const blockEnd = this.findBlockEnd(source, match.index + match[0].length - 1);
        const loopBody = source.slice(match.index, blockEnd);
        const hasExternalCall = /\.call\s*\{|\.transfer\(|\.send\(/.test(loopBody);
        
        findings.push({
          line,
          severity: hasExternalCall ? 'high' : 'medium',
          message: `Unbounded for loop at line ${line} iterating over dynamic array${hasExternalCall ? ' with external calls' : ''}`,
          code: match[0].slice(0, 50) + '...',
          recommendation: hasExternalCall 
            ? 'Use pull over push pattern: let users withdraw instead of sending'
            : 'Add pagination or limit array size'
        });
      }
    }
    
    return findings;
  },
  
  walkAST(node, callback) {
    if (!node || typeof node !== 'object') return;
    
    callback(node);
    
    for (const key of Object.keys(node)) {
      const value = node[key];
      if (Array.isArray(value)) {
        value.forEach(child => this.walkAST(child, callback));
      } else if (value && typeof value === 'object') {
        this.walkAST(value, callback);
      }
    }
  },
  
  hasArrayLengthCondition(node) {
    // Check condition for .length access
    const condition = node.condition;
    if (!condition) return false;
    
    return this.hasMemberAccess(condition, 'length');
  },
  
  hasMemberAccess(node, memberName) {
    if (!node || typeof node !== 'object') return false;
    
    if (node.type === 'MemberAccess' && node.memberName === memberName) {
      return true;
    }
    
    for (const key of Object.keys(node)) {
      const value = node[key];
      if (Array.isArray(value)) {
        for (const child of value) {
          if (this.hasMemberAccess(child, memberName)) return true;
        }
      } else if (value && typeof value === 'object') {
        if (this.hasMemberAccess(value, memberName)) return true;
      }
    }
    
    return false;
  },
  
  hasExternalCallInNode(node) {
    if (!node || typeof node !== 'object') return false;
    
    // Check for .call, .transfer, .send
    if (node.type === 'MemberAccess') {
      if (['call', 'transfer', 'send', 'delegatecall'].includes(node.memberName)) {
        return true;
      }
    }
    
    for (const key of Object.keys(node)) {
      const value = node[key];
      if (Array.isArray(value)) {
        for (const child of value) {
          if (this.hasExternalCallInNode(child)) return true;
        }
      } else if (value && typeof value === 'object') {
        if (this.hasExternalCallInNode(value)) return true;
      }
    }
    
    return false;
  },
  
  hasStateChangeInNode(node) {
    if (!node || typeof node !== 'object') return false;
    
    // Check for state variable assignments
    if (node.type === 'BinaryOperation' && node.operator === '=') {
      return true;
    }
    
    if (node.type === 'UnaryOperation' && ['++', '--', 'delete'].includes(node.operator)) {
      return true;
    }
    
    for (const key of Object.keys(node)) {
      const value = node[key];
      if (Array.isArray(value)) {
        for (const child of value) {
          if (this.hasStateChangeInNode(child)) return true;
        }
      } else if (value && typeof value === 'object') {
        if (this.hasStateChangeInNode(value)) return true;
      }
    }
    
    return false;
  },
  
  getNodeCode(source, node) {
    if (!node.loc) return '';
    const lines = source.split('\n');
    const startLine = node.loc.start.line - 1;
    const endLine = node.loc.end.line - 1;
    return lines.slice(startLine, endLine + 1).join('\n').slice(0, 100);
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
  }
};

export default dosDetector;
