import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Truck } from 'lucide-react';
import { StatsCard } from '../../components/ui/StatsCard';

describe('StatsCard', () => {
  const defaultProps = {
    label: 'Viajes Activos',
    value: '24',
    icon: Truck,
    color: 'text-primary-600 bg-primary-100',
  };

  it('renders label and value', () => {
    render(<StatsCard {...defaultProps} />);
    expect(screen.getByText('Viajes Activos')).toBeInTheDocument();
    expect(screen.getByText('24')).toBeInTheDocument();
  });

  it('renders positive trend', () => {
    render(<StatsCard {...defaultProps} trend="+12%" trendUp />);
    expect(screen.getByText('+12%')).toBeInTheDocument();
  });

  it('renders negative trend', () => {
    render(<StatsCard {...defaultProps} trend="-5%" trendUp={false} />);
    expect(screen.getByText('-5%')).toBeInTheDocument();
  });

  it('renders icon', () => {
    const { container } = render(<StatsCard {...defaultProps} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('does not render trend when not provided', () => {
    render(<StatsCard {...defaultProps} />);
    expect(screen.queryByText('%')).not.toBeInTheDocument();
  });
});
