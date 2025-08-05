export interface BannerElementProps {
  isActive?: boolean;
  text?: string;
  link?: {
    text: string;
    href: string;
  };
  backgroundColor?: 'amber' | 'red' | 'blue' | 'green' | 'gray';
  textColor?: 'white' | 'black' | 'gray';
  priority?: 'high' | 'medium' | 'low';
}
