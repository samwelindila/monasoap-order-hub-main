import { Clock, Truck, CheckCircle, XCircle } from 'lucide-react';
import { OrderStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: OrderStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    pending: {
      className: 'status-pending',
      icon: Clock,
      label: 'Pending',
    },
    'on-delivery': {
      className: 'status-delivery',
      icon: Truck,
      label: 'On Delivery',
    },
    completed: {
      className: 'status-completed',
      icon: CheckCircle,
      label: 'Completed',
    },
    cancelled: {
      className: 'status-cancelled',
      icon: XCircle,
      label: 'Cancelled',
    },
  };

  const { className, icon: Icon, label } = config[status];

  return (
    <span className={`status-badge ${className}`}>
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}
