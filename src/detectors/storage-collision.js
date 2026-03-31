/**
 * Storage Collision Detector
 * Detects potential storage collision issues in upgradeable contracts
 */

export const storageCollisionDetector = {
  id: 'STORAGE-001',
  name: 'Storage Collision',
  severity: 'critical',
  description: 'Storage layout may collide between implementation and proxy',
  
  check(source, ast) {
    const findings = [];
    
    // Check if this is an upgradeable contract
    const isUpgradeable = /upgradeable|proxy|UUPS|TransparentUpgradeableProxy/.test(source);
    
    if (!isUpgradeable) {
      return findings;
    }
    
    // Check for storage gaps
    const hasStorageGap = /uint256\[\d*\]\s+private\s+__gap|__gap\s*;/i.test(source);
    
    if (!hasStorageGap) {
      // Check if it's an implementation contract with state variables
      const stateVarMatches = source.matchAll(/(uint|int|address|bool|bytes|mapping|string|struct|enum)\s+(\w+)\s*[=;]/gi);
      const stateVars = [...stateVarMatches];
      
      if (stateVars.length > 0) {
        const firstVar = stateVars[0];
        const line = this.getLineNumber(source, firstVar.index);
        
        findings.push({
          line,
          severity: 'high',
          message: `Upgradeable contract may have storage collision - no __gap found`,
          code: firstVar[0],
          recommendation: 'Add storage gap: uint256[50] private __gap; at end of contract'
        });
      }
    }
    
    // Check for inherited storage
    const inheritanceMatches = source.match(/contract\s+\w+\s+is\s+([^\{]+)/i);
    if (inheritanceMatches) {
      const parents = inheritanceMatches[1].split(',').map(s => s.trim());
      const hasStorageParent = parents.some(p => /Initializable|Ownable|AccessControl|Pausable/.test(p));
      
      if (hasStorageParent && !hasStorageGap) {
        findings.push({
          line: this.getLineNumber(source, inheritanceMatches.index),
          severity: 'medium',
          message: `Contract inherits from ${parents.join(', ')} - ensure storage compatibility`,
          code: inheritanceMatches[0],
          recommendation: 'Verify parent contract storage layout and use inheritance order consistently'
        });
      }
    }
    
    return findings;
  },
  
  getLineNumber(source, index) {
    return source.slice(0, index).split('\n').length;
  }
};

export default storageCollisionDetector;
