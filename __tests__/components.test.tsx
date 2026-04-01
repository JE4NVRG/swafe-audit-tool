import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge, StatusBadge, PriorityBadge, SeverityBadge } from '@/components/Badge';

// Mock do useTheme para componentes que usam contexto
vi.mock('@/components/ThemeProvider', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: vi.fn() }),
}));

describe('Badge Components', () => {
  describe('Badge', () => {
    it('should render with default variant', () => {
      render(<Badge>Test</Badge>);
      expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Badge variant="success">Success</Badge>);
      expect(screen.getByText('Success')).toBeInTheDocument();
      
      rerender(<Badge variant="error">Error</Badge>);
      expect(screen.getByText('Error')).toBeInTheDocument();
      
      rerender(<Badge variant="warning">Warning</Badge>);
      expect(screen.getByText('Warning')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Badge size="sm">Small</Badge>);
      expect(screen.getByText('Small')).toBeInTheDocument();
      
      rerender(<Badge size="md">Medium</Badge>);
      expect(screen.getByText('Medium')).toBeInTheDocument();
    });
  });

  describe('StatusBadge', () => {
    it('should render all status types', () => {
      const statuses = ['pending', 'in_progress', 'completed', 'archived'] as const;
      statuses.forEach(status => {
        render(<StatusBadge status={status} />);
        expect(screen.getByText(status === 'in_progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1))).toBeInTheDocument();
      });
    });
  });

  describe('PriorityBadge', () => {
    it('should render all priority types', () => {
      const priorities = ['low', 'medium', 'high', 'critical'] as const;
      priorities.forEach(priority => {
        render(<PriorityBadge priority={priority} />);
        expect(screen.getByText(priority.charAt(0).toUpperCase() + priority.slice(1))).toBeInTheDocument();
      });
    });
  });

  describe('SeverityBadge', () => {
    it('should render all severity types', () => {
      const severities = ['low', 'medium', 'high', 'critical'] as const;
      severities.forEach(severity => {
        render(<SeverityBadge severity={severity} />);
        expect(screen.getByText(severity.charAt(0).toUpperCase() + severity.slice(1))).toBeInTheDocument();
      });
    });
  });
});
