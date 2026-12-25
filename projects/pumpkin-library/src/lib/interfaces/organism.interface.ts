import { CTA } from './atom.interface';
import { Icon } from './atom.interface';

export interface AlertItem {
  icon?: Icon;
  headline: string;
  description: string;
  cta?: CTA;
  closinglabel?: string;
  status?: string;
}
