import { afterNextRender, Component, signal } from '@angular/core';
import { IconComponent } from 'pumpkin-library/icon';
import { CTA, LinkComponent, LinkVariant } from 'pumpkin-library/link';
import { Card, CardsComponent } from 'pumpkin-library/cards';
import { AlertItem, Alertbanner } from 'pumpkin-library/alertbanner';
import {
  alertItemFields,
  alertbannerInputs,
  animations,
  breakpoints,
  cardFields,
  cardsInputs,
  ctaFields,
  iconInputs,
  linkInputs,
  mixins,
  sassVariables,
  typographyMixins,
} from './reference-data';

@Component({
  imports: [IconComponent, LinkComponent, CardsComponent, Alertbanner],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly colors = [
    'background-primary',
    'background-primary-transparent',
    'background-secondary',
    'background-accent',
    'surface',
    'overlay',
    'text-primary',
    'text-muted',
    'text-on-background-secondary',
    'text-on-background-accent',
    'text-on-primary',
    'text-on-secondary',
    'text-on-accent',
    'primary',
    'secondary',
    'accent',
    'border',
    'border-strong',
    'focus',
    'shadow',
    'error',
    'text-on-error',
    'success',
    'text-on-success',
    'warning',
    'text-on-warning',
    'info',
    'text-on-info',
  ];

  protected readonly withoutPicker = new Set(['background-primary-transparent', 'overlay']);

  protected readonly sections = [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'breakpoints', label: 'Breakpoints' },
    { id: 'sass-variables', label: 'Sass variables' },
    { id: 'mixins', label: 'Mixins' },
    { id: 'animations', label: 'Animations' },
    { id: 'icon', label: 'Icon' },
    { id: 'link', label: 'Link' },
    { id: 'cards', label: 'Cards' },
    { id: 'alertbanner', label: 'Alertbanner' },
  ];

  protected readonly typographyMixins = typographyMixins;
  protected readonly breakpoints = breakpoints;
  protected readonly sassVariables = sassVariables;
  protected readonly mixins = mixins;
  protected readonly animations = animations;
  protected readonly iconInputs = iconInputs;
  protected readonly linkInputs = linkInputs;
  protected readonly ctaFields = ctaFields;
  protected readonly cardsInputs = cardsInputs;
  protected readonly cardFields = cardFields;
  protected readonly alertbannerInputs = alertbannerInputs;
  protected readonly alertItemFields = alertItemFields;

  protected readonly values = signal<Record<string, string>>({});
  protected readonly copied = signal(false);
  protected readonly darkMode = signal(false);

  protected readonly icons: { prefix: string; name: string }[] = [
    { prefix: 'fas', name: 'gear' },
    { prefix: 'far', name: 'heart' },
    { prefix: 'fab', name: 'github' },
  ];

  protected readonly variants: LinkVariant[] = [
    'text',
    'inline',
    'icon',
    'button-primary',
    'button-secondary',
  ];

  protected readonly links: { title: string; item: CTA }[] = [
    {
      title: 'internal',
      item: { type: 'internal', href: '/', label: 'Internal link' },
    },
    {
      title: 'external',
      item: { type: 'external', href: 'https://example.com', label: 'External link' },
    },
    {
      title: 'icon left',
      item: {
        type: 'internal',
        href: '/',
        label: 'Icon left',
        icon: { name: 'arrow-left' },
        iconPosition: 'left',
      },
    },
    {
      title: 'icon right (default)',
      item: { type: 'internal', href: '/', label: 'Icon right', icon: { name: 'arrow-right' } },
    },
    {
      title: 'icon with color',
      item: {
        type: 'internal',
        href: '/',
        label: 'Colored icon',
        icon: { name: 'star', color: 'var(--color-accent)' },
      },
    },
    {
      title: 'brand icon, external',
      item: {
        type: 'external',
        href: 'https://github.com',
        label: 'GitHub',
        icon: { name: 'github', prefix: 'fab' },
      },
    },
  ];

  protected readonly cardGroups: { variant: string; items: Card[] }[] = [
    {
      variant: 'simple',
      items: [
        {
          variant: 'simple',
          headline: 'Pumpkin soup',
          text: 'Creamy, with roasted seeds.',
          image: { src: 'https://placehold.co/600x400', alt: '' },
          cta: { type: 'internal', href: '#cards', label: 'Pumpkin soup' },
        },
        {
          variant: 'simple',
          headline: 'Favourites',
          text: 'Recipes you saved.',
          icon: { name: 'heart' },
          cta: { type: 'internal', href: '#cards', label: 'Favourites' },
        },
        {
          variant: 'simple',
          headline: 'Roasted vegetables from the oven',
          text: 'Carrots, beetroot and parsnips with rosemary. Ready in about forty minutes.',
          image: { src: 'https://placehold.co/600x400', alt: '' },
          cta: { type: 'internal', href: '#cards', label: 'Roasted vegetables from the oven' },
        },
      ],
    },
    {
      variant: 'full',
      items: [
        {
          variant: 'full',
          date: '17.12.2026',
          subline: '1 serving',
          headline: 'Sourdough bread',
          tags: [
            { name: '75 min', icon: { name: 'clock' } },
            { name: 'Vegetarian', icon: { name: 'leaf' } },
            { name: 'Oven', icon: { name: 'fire' } },
            { name: 'Bread', icon: { name: 'bread-slice' } },
            { name: 'Contains gluten', icon: { name: 'wheat-awn' } },
            { name: 'Freezable', icon: { name: 'snowflake' } },
            { name: 'Sourdough', icon: { name: 'seedling' } },
            { name: 'Without egg', icon: { name: 'egg' } },
          ],
          text: 'Crusty loaf with a long rest in the fridge.',
          image: { src: 'https://placehold.co/600x400', alt: '' },
          cta: { type: 'internal', href: '/', label: 'View recipe' },
        },
        {
          variant: 'full',
          date: '17.12.2026',
          subline: '1 serving',
          headline: 'Sourdough bread',
          tags: [
            { name: '75 min', icon: { name: 'clock' } },
            { name: 'Vegetarian', icon: { name: 'leaf' } },
            { name: 'Oven', icon: { name: 'fire' } },
            { name: 'Bread', icon: { name: 'bread-slice' } },
            { name: 'Contains gluten', icon: { name: 'wheat-awn' } },
          ],
          text: 'Crusty loaf with a long rest in the fridge.',
          image: { src: 'https://placehold.co/600x400', alt: '' },
          cta: { type: 'internal', href: '/', label: 'View recipe' },
        },
        {
          variant: 'full',
          subline: '4 servings',
          headline: 'Pumpkin risotto with sage butter',
          tags: [
            { name: '45 min', icon: { name: 'clock' } },
            { name: 'Vegetarian', icon: { name: 'leaf' } },
          ],
          text: 'Arborio rice cooked slowly in vegetable stock, finished with roasted pumpkin, parmesan and crispy sage leaves.',
          image: { src: 'https://placehold.co/600x400', alt: '' },
          cta: { type: 'internal', href: '/', label: 'View recipe' },
        },
      ],
    },
    {
      variant: 'full icon',
      items: [
        {
          variant: 'full',
          subline: 'Kitchen',
          tags: [
            { name: '75 min', icon: { name: 'clock' } },
            { name: 'Vegetarian', icon: { name: 'leaf' } },
            { name: 'Oven', icon: { name: 'fire' } },
          ],
          headline: 'Shopping list',
          text: 'Everything you need this week.',
          icon: { name: 'utensils' },
          cta: { type: 'internal', href: '/', label: 'Open list' },
        },
        {
          variant: 'full',
          subline: 'Dashboard',
          headline: 'Kitchen Dashboard',
          text: 'Lorem Ipsum Dolor Set',
          icon: { name: 'bug' },
          cta: { type: 'internal', href: '/', label: 'Open list' },
        },
        {
          variant: 'full',
          subline: 'Kitchen',
          headline: 'Shopping list',
          text: 'Everything you need this week.',
          icon: { name: 'utensils' },
          cta: { type: 'internal', href: '/', label: 'Open list' },
        },
      ],
    },
    {
      variant: 'contact',
      items: [
        {
          variant: 'contact',
          headline: 'Email',
          icon: { name: 'envelope' },
          cta: { type: 'external', href: 'mailto:hello@example.com', label: 'hello@example.com' },
        },
        {
          variant: 'contact',
          headline: 'Phone',
          icon: { name: 'phone', prefix: 'fas' },
          cta: { type: 'external', href: 'tel:+490000000000', label: '+49 000 000 0000' },
        },
        {
          variant: 'contact',
          headline: 'GitHub',
          icon: { name: 'github', prefix: 'fab' },
          cta: { type: 'external', href: 'https://github.com', label: 'github.com' },
        },
      ],
    },
    {
      variant: 'reference',
      items: [
        {
          variant: 'reference',
          headline: 'Bakery website',
          subline: 'Design and development',
          text: 'Landing page with opening hours and a weekly menu.',
          image: { src: 'https://placehold.co/400x300', alt: '' },
          cta: {
            type: 'external',
            href: 'https://github.com',
            label: 'Show Website',
            icon: { name: 'arrow-right' },
          },
        },
        {
          variant: 'reference',
          headline: 'Café logo',
          text: 'Square logo for signs and social media.',
          image: { src: 'https://placehold.co/300x300', alt: '' },
        },
        {
          variant: 'reference',
          headline: 'Farmers market banner',
          subline: 'Print',
          text: 'Wide banner for the market stall, printed on canvas.',
          image: { src: 'https://placehold.co/600x200', alt: '' },
          cta: {
            type: 'external',
            href: 'https://github.com',
            label: 'Show Website',
            icon: { name: 'arrow-right' },
          },
        },
      ],
    },
  ];

  protected readonly alerts: { title: string; item: AlertItem }[] = [
    {
      title: 'with link error status',
      item: {
        icon: { name: 'circle-info' },
        headline: 'New recipes',
        description: 'Ten <strong>pumpkin recipes</strong> were added this week.',
        cta: { type: 'internal', href: '/', fragment: 'alertbanner', label: 'Show recipes' },
        closinglabel: 'Close',
        status: 'error',
      },
    },
    {
      title: 'info',
      item: {
        icon: { name: 'circle-info' },
        headline: 'New recipes',
        description: 'Ten <strong>pumpkin recipes</strong> were added this week.',
        cta: { type: 'internal', href: '/', fragment: 'alertbanner', label: 'Show recipes' },
        closinglabel: 'Close',
        status: 'info',
      },
    },
    {
      title: 'success',
      item: {
        icon: { name: 'circle-info' },
        headline: 'New recipes',
        description: 'Ten <strong>pumpkin recipes</strong> were added this week.',
        cta: { type: 'internal', href: '/', fragment: 'alertbanner', label: 'Show recipes' },
        closinglabel: 'Close',
        status: 'success',
      },
    },
    {
      title: 'warning',
      item: {
        icon: { name: 'circle-info' },
        headline: 'New recipes',
        description: 'Ten <strong>pumpkin recipes</strong> were added this week.',
        cta: { type: 'internal', href: '/', fragment: 'alertbanner', label: 'Show recipes' },
        closinglabel: 'Close',
        status: 'warning',
      },
    },
    {
      title: 'without link',
      item: {
        icon: { name: 'bell' },
        headline: 'Maintenance',
        description: 'The site is offline on Sunday from 2 to 4 am.',
        closinglabel: 'Close',
      },
    },
  ];

  constructor() {
    afterNextRender(() => {
      this.darkMode.set(matchMedia('(prefers-color-scheme: dark)').matches);
      this.readValues();
    });
  }

  protected toggleTheme(): void {
    const dark = !this.darkMode();
    const root = document.documentElement;
    root.removeAttribute('style');
    root.dataset['theme'] = dark ? 'dark' : 'light';
    this.darkMode.set(dark);
    this.copied.set(false);
    this.readValues();
  }

  protected setColor(color: string, value: string): void {
    const style = document.documentElement.style;
    style.setProperty(`--color-${color}`, value);
    if (color === 'background-primary') {
      style.setProperty('--color-background-primary-transparent', `${value}ef`);
    }
    this.copied.set(false);
    this.readValues();
  }

  protected async copyRoot(): Promise<void> {
    const lines = this.colors.map((color) => `  --color-${color}: ${this.values()[color]};`);
    await navigator.clipboard.writeText(`:root {\n${lines.join('\n')}\n}\n`);
    this.copied.set(true);
  }

  private readValues(): void {
    const computed = getComputedStyle(document.documentElement);
    this.values.set(
      Object.fromEntries(
        this.colors.map((color) => [color, computed.getPropertyValue(`--color-${color}`).trim()]),
      ),
    );
  }
}
