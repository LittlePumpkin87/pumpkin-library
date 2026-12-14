import { afterNextRender, Component, signal } from '@angular/core';
import { IconComponent } from 'pumpkin-library/icon';
import { CTA, LinkComponent, LinkVariant } from 'pumpkin-library/link';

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
    'primary',
    'secondary',
    'accent',
    'text-light',
    'text-dark',
    'shadow',
  ];

  protected readonly values = signal<Record<string, string>>({});
  protected readonly copied = signal(false);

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
    afterNextRender(() => this.readValues());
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
