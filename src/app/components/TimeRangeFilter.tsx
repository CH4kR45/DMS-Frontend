import { Calendar } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

export type TimeRange = '1day' | '1week' | '1month' | '1year' | 'custom';

interface TimeRangeFilterProps {
  value: TimeRange;
  onChange: (value: TimeRange) => void;
  className?: string;
}

export function TimeRangeFilter({ value, onChange, className = '' }: TimeRangeFilterProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Calendar className="h-4 w-4 text-muted-foreground" />
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1day">Last 24 Hours</SelectItem>
          <SelectItem value="1week">Last 7 Days</SelectItem>
          <SelectItem value="1month">Last 30 Days</SelectItem>
          <SelectItem value="1year">Last 12 Months</SelectItem>
          <SelectItem value="custom">Custom Range</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
