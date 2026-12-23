import { CTA, Icon, Image } from './atom.interface';

export interface Card {
  variant: CardVariant;
  headline?: string;
  subline?: string;
  date?: string;
  tags?: Tag[];
  image?: Image;
  icon?: Icon;
  text?: string;
  cta?: CTA;
}
export interface Tag {
  name: string;
  icon: Icon;
}
export type CardVariant = 'simple' | 'full' | 'contact' | 'reference';
