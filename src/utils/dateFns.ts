import { format } from 'date-fns';

export function getFormattedToday(): string {
  return format(new Date(), 'MMMM d');
}
