export interface CTA {
  label: string;
  href: string;
  fragment?: string;
  type: 'internal' | 'external';
  icon?: Icon;
  iconPosition?: 'left' | 'right';
}

export type LinkVariant = 'text' | 'icon' | 'inline' | 'button-primary' | 'button-secondary';

export interface Icon {
  name: string;
  prefix?: string;
  color?: string;
}

export interface TextBlock {
  subline: string;
  richtext: string;
  headline: string;
  centered: boolean;
  format: 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6';
}

export interface Image {
  src: string;
  alt: string;
}
