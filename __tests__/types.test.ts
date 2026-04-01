import { describe, it, expect } from 'vitest';
import { seedAudits, seedFindings, calculateAuditStats } from '@/lib/seed-data';

describe('seed-data', () => {
  describe('seedAudits', () => {
    it('should have at least 10 audits', () => {
      expect(seedAudits.length).toBeGreaterThanOrEqual(10);
    });

    it('should have valid audit properties', () => {
      const audit = seedAudits[0];
      expect(audit.id).toBeDefined();
      expect(audit.title).toBeDefined();
      expect(audit.status).toBeDefined();
      expect(audit.priority).toBeDefined();
      expect(audit.category).toBeDefined();
      expect(audit.createdAt).toBeDefined();
    });

    it('should have valid status values', () => {
      const validStatuses = ['pending', 'in_progress', 'completed', 'archived'];
      seedAudits.forEach(audit => {
        expect(validStatuses).toContain(audit.status);
      });
    });

    it('should have valid priority values', () => {
      const validPriorities = ['low', 'medium', 'high', 'critical'];
      seedAudits.forEach(audit => {
        expect(validPriorities).toContain(audit.priority);
      });
    });
  });

  describe('seedFindings', () => {
    it('should have at least 8 findings', () => {
      expect(seedFindings.length).toBeGreaterThanOrEqual(8);
    });

    it('should have valid finding properties', () => {
      const finding = seedFindings[0];
      expect(finding.id).toBeDefined();
      expect(finding.auditId).toBeDefined();
      expect(finding.title).toBeDefined();
      expect(finding.severity).toBeDefined();
      expect(finding.status).toBeDefined();
      expect(finding.recommendation).toBeDefined();
    });

    it('should have valid severity values', () => {
      const validSeverities = ['low', 'medium', 'high', 'critical'];
      seedFindings.forEach(finding => {
        expect(validSeverities).toContain(finding.severity);
      });
    });

    it('should have valid status values', () => {
      const validStatuses = ['open', 'in_progress', 'resolved', 'accepted'];
      seedFindings.forEach(finding => {
        expect(validStatuses).toContain(finding.status);
      });
    });
  });

  describe('calculateAuditStats', () => {
    it('should calculate correct stats', () => {
      const stats = calculateAuditStats(seedAudits, seedFindings);
      
      expect(stats.totalAudits).toBe(seedAudits.length);
      expect(stats.totalFindings).toBe(seedFindings.length);
      expect(stats.completedAudits).toBeLessThanOrEqual(stats.totalAudits);
      expect(stats.pendingAudits).toBeLessThanOrEqual(stats.totalAudits);
    });

    it('should have non-negative values', () => {
      const stats = calculateAuditStats(seedAudits, seedFindings);
      
      expect(stats.totalAudits).toBeGreaterThanOrEqual(0);
      expect(stats.completedAudits).toBeGreaterThanOrEqual(0);
      expect(stats.pendingAudits).toBeGreaterThanOrEqual(0);
      expect(stats.totalFindings).toBeGreaterThanOrEqual(0);
      expect(stats.criticalFindings).toBeGreaterThanOrEqual(0);
      expect(stats.highFindings).toBeGreaterThanOrEqual(0);
      expect(stats.mediumFindings).toBeGreaterThanOrEqual(0);
      expect(stats.lowFindings).toBeGreaterThanOrEqual(0);
    });
  });
});
