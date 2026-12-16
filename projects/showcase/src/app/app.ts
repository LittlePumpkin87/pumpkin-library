import { afterNextRender, Component, signal } from '@angular/core';
import { IconComponent } from 'pumpkin-library/icon';
import { CTA, LinkComponent, LinkVariant } from 'pumpkin-library/link';
import {
  animations,
  breakpoints,
  ctaFields,
  iconInputs,
  linkInputs,
  mixins,
  sassVariables,
  typographyMixins,
} from './reference-data';

@Component({
  imports: [IconComponent, LinkComponent],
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
  ];

  protected readonly typographyMixins = typographyMixins;
  protected readonly breakpoints = breakpoints;
  protected readonly sassVariables = sassVariables;
  protected readonly mixins = mixins;
  protected readonly animations = animations;
  protected readonly iconInputs = iconInputs;
  protected readonly linkInputs = linkInputs;
  protected readonly ctaFields = ctaFields;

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
