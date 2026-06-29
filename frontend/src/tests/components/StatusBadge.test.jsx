import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../../components/ui/StatusBadge';

describe('StatusBadge', () => {
  it('renders "En Tránsito" status correctly', () => {
    render(<StatusBadge status="en_transito" />);
    expect(screen.getByText('En Tránsito')).toBeInTheDocument();
  });

  it('renders "Entregado" status correctly', () => {
    render(<StatusBadge status="entregado" />);
    expect(screen.getByText('Entregado')).toBeInTheDocument();
  });

  it('renders "Anulado" status correctly', () => {
    render(<StatusBadge status="anulado" />);
    expect(screen.getByText('Anulado')).toBeInTheDocument();
  });

  it('renders "Borrador" status correctly', () => {
    render(<StatusBadge status="borrador" />);
    expect(screen.getByText('Borrador')).toBeInTheDocument();
  });

  it('renders unknown status as label', () => {
    render(<StatusBadge status="custom_status" />);
    expect(screen.getByText('custom_status')).toBeInTheDocument();
  });

  it('renders icon element', () => {
    const { container } = render(<StatusBadge status="activo" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
