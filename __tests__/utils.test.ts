import { describe, it, expect } from 'vitest';
import { cn, formatDate, formatDateTime } from '@/lib/utils';

describe('utils', () => {
  describe('cn', () => {
    it('should merge class names correctly', () => {
      expect(cn('foo', 'bar')).toBe('foo bar');
    });

    it('should handle conditional classes', () => {
      expect(cn('foo', true && 'bar', false && 'baz')).toBe('foo bar');
    });

    it('should merge tailwind classes with twMerge', () => {
      expect(cn('px-4', 'px-8')).toBe('px-8');
    });
  });

  describe('formatDate', () => {
    it('should format date string correctly', () => {
      const result = formatDate('2026-03-15T10:30:00Z');
      expect(result).toMatch(/Mar 15, 2026|15\/03\/2026|15\. 03\. 2026/);
    });

    it('should format Date object correctly', () => {
      const date = new Date('2026-01-01T00:00:00Z');
      const result = formatDate(date);
      expect(result).toMatch(/Jan 1, 2026|01\/01\/2026|01\. 01\. 2026/);
    });
  });

  describe('formatDateTime', () => {
    it('should format datetime with time', () => {
      const result = formatDateTime('2026-03-15T10:30:00Z');
      expect(result).toContain('2026');
    });
  });
});
