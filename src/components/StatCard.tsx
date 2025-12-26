import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  index?: number;
}

export function StatCard({ icon: Icon, value, label, index = 0 }: StatCardProps) {
  return (
    <div 
      className="bg-card rounded-xl p-6 card-hover flex items-center gap-5"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="text-muted-foreground text-sm">{label}</div>
      </div>
    </div>
  );
}
