export interface TypographyMixin {
  name: string;
  base: string;
  desktop: string;
}

export interface Breakpoint {
  name: string;
  minWidth: string;
  query: string;
}

export interface SassVariableGroup {
  title: string;
  items: { name: string; value: string }[];
}

export interface MixinReference {
  name: string;
  params: string;
}

export const typographyMixins: TypographyMixin[] = [
  { name: 'typography-xxs', base: '0.8rem / 1.3rem', desktop: '0.8rem / 1.3rem' },
  { name: 'typography-xs', base: '0.8rem / 1.3rem', desktop: '1rem / 1.5rem' },
  { name: 'typography-s', base: '1rem / 1.5rem', desktop: '1.3rem / 1.8rem' },
  { name: 'typography-m', base: '1.3rem / 1.8rem', desktop: '1.5rem / 2rem' },
  { name: 'typography-l', base: '1.5rem / 2rem', desktop: '2rem / 2.5rem' },
  { name: 'typography-xl', base: '2rem / 2.5rem', desktop: '2.5rem / 3rem' },
  { name: 'typography-xxl', base: '2.5rem / 3rem', desktop: '3rem / 4rem' },
];

export const breakpoints: Breakpoint[] = [
  { name: 'mobile-small', minWidth: '561px', query: 'screen and (min-width: 561px)' },
  { name: 'mobile-medium', minWidth: '761px', query: 'screen and (min-width: 761px)' },
  { name: 'tablet', minWidth: '991px', query: 'screen and (min-width: 991px)' },
  { name: 'small-desktop', minWidth: '1281px', query: 'screen and (min-width: 1281px)' },
  { name: 'medium-desktop', minWidth: '1501px', query: 'screen and (min-width: 1501px)' },
  { name: 'large-desktop', minWidth: '1921px', query: '(min-width: 1921px)' },
  { name: 'huge-desktop', minWidth: '2250px', query: '(min-width: 2250px)' },
];

export const sassVariables: SassVariableGroup[] = [
  {
    title: 'Font size',
    items: [
      { name: '$fontsize-xxs', value: '0.8rem' },
      { name: '$fontsize-xs', value: '1rem' },
      { name: '$fontsize-s', value: '1.3rem' },
      { name: '$fontsize-m', value: '1.5rem' },
      { name: '$fontsize-l', value: '2rem' },
      { name: '$fontsize-xl', value: '2.5rem' },
      { name: '$fontsize-xxl', value: '3rem' },
    ],
  },
  {
    title: 'Line height',
    items: [
      { name: '$lineheight-xxs', value: '1.3rem' },
      { name: '$lineheight-xs', value: '1.5rem' },
      { name: '$lineheight-s', value: '1.8rem' },
      { name: '$lineheight-m', value: '2rem' },
      { name: '$lineheight-l', value: '2.5rem' },
      { name: '$lineheight-xl', value: '3rem' },
      { name: '$lineheight-xxl', value: '4rem' },
    ],
  },
  {
    title: 'Spacing',
    items: [
      { name: '$spacing-01', value: '0.3rem' },
      { name: '$spacing-02', value: '0.5rem' },
      { name: '$spacing-03', value: '0.8rem' },
      { name: '$spacing-04', value: '1rem' },
      { name: '$spacing-05', value: '2rem' },
    ],
  },
  {
    title: 'Layout',
    items: [
      { name: '$layout-01', value: '3rem' },
      { name: '$layout-02', value: '5rem' },
      { name: '$layout-03', value: '10rem' },
    ],
  },
  {
    title: 'Shadows (for filter)',
    items: [
      {
        name: '$shadow-header',
        value:
          'drop-shadow($text-primary -2px -2px 1px) drop-shadow($background-accent -0.1rem -0.1rem 5rem) drop-shadow($background-accent 0.1rem 0.1rem 5rem)',
      },
      {
        name: '$shadow-default',
        value: 'drop-shadow($shadow 0 0.2rem 0.2rem) drop-shadow($shadow 0 -0.2rem 0.2rem)',
      },
      { name: '$shadow-subtle', value: 'drop-shadow($shadow 0 0.2rem 0.2rem)' },
      {
        name: '$shadow-secondary',
        value: 'drop-shadow($secondary 0 0.2rem 0.2rem) drop-shadow($secondary 0 -0.2rem 0.2rem)',
      },
      {
        name: '$shadow-primary',
        value: 'drop-shadow($primary 0 0.2rem 0.2rem) drop-shadow($primary 0 -0.2rem 0.2rem)',
      },
      {
        name: '$shadow-accent',
        value: 'drop-shadow($accent 0 0.2rem 0.2rem) drop-shadow($accent 0 -0.2rem 0.2rem)',
      },
    ],
  },
  {
    title: 'Border radius',
    items: [
      { name: '$border-bottom', value: '0.5rem 0.5rem 2rem 2rem' },
      { name: '$border-top', value: '2rem 2rem 0.5rem 0.5rem' },
    ],
  },
];

export const mixins: MixinReference[] = [
  { name: 'flex', params: '$direction: row, $justify: center, $align: center, $wrap: wrap' },
  {
    name: 'grid',
    params:
      '$columns: 1fr, $rows: auto, $gap: 0, $justify-items: stretch, $align-items: stretch',
  },
  {
    name: 'transition',
    params: '$properties: all, $duration: 600ms, $timing-function: ease-in-out, $delay: 0s',
  },
  { name: 'border-open-drop', params: '$color' },
  { name: 'border-open-drop-right', params: '$color' },
  { name: 'border-open', params: '$color' },
  { name: 'border-bottom', params: '$color' },
  { name: 'border-top', params: '$color' },
  { name: 'border-elipse', params: '$color' },
  { name: 'border-elipse-flip', params: '$color' },
  { name: 'tile-width', params: '$columns (clamped to 1–3), $gap' },
  { name: 'dark-mode', params: '@content, global stylesheet only' },
];

export const animations: string[] = [
  'Grow',
  'GrowLeft',
  'text-pop-up-top',
  'pop-up-top',
  'pop-up-down',
  'slide-in',
  'tracking-in',
  'flip-in',
  'jello-horizontal',
];

export interface InputReference {
  name: string;
  type: string;
  description: string;
}

export const iconInputs: InputReference[] = [
  { name: 'iconName', type: 'string', description: 'Font Awesome name without fa-, e.g. gear' },
  { name: 'iconPrefix', type: 'string', description: 'fas solid (default), far regular, fab brands' },
  { name: 'color', type: 'string', description: 'optional CSS color, e.g. var(--color-accent)' },
];

export const linkInputs: InputReference[] = [
  { name: 'item', type: 'CTA', description: 'required, see the fields below' },
  {
    name: 'variant',
    type: 'LinkVariant',
    description: "'text' (default), 'inline', 'icon', 'button-primary', 'button-secondary'",
  },
];

export const ctaFields: InputReference[] = [
  { name: 'label', type: 'string', description: 'link text; with variant icon the accessible name' },
  { name: 'href', type: 'string', description: 'route for internal, URL for external' },
  {
    name: 'type',
    type: "'internal' | 'external'",
    description: 'internal: Angular router, same tab; external: new tab',
  },
  { name: 'fragment', type: 'string?', description: 'internal only, jumps to an id' },
  { name: 'icon', type: 'Icon?', description: '{ name, prefix?, color? }, as on the Icon component' },
  { name: 'iconPosition', type: "'left' | 'right'?", description: 'default right' },
];

export const cardsInputs: InputReference[] = [
  { name: 'items', type: 'Card[]', description: 'cards shown in one row, default []' },
];

export const cardFields: InputReference[] = [
  {
    name: 'variant',
    type: 'CardVariant',
    description: "required: 'simple', 'full', 'contact' or 'reference'",
  },
  { name: 'headline', type: 'string?', description: 'all variants' },
  { name: 'subline', type: 'string?', description: 'full' },
  { name: 'date', type: 'string?', description: 'full, shown as given' },
  {
    name: 'tags',
    type: 'Tag[]?',
    description:
      '{ name, icon }; full. Short labels, e.g. cooking time or category. The icon takes the text color, icon.color is ignored',
  },
  {
    name: 'image',
    type: 'Image?',
    description: '{ src, alt }; simple and full. Empty alt for a decorative image',
  },
  {
    name: 'icon',
    type: 'Icon?',
    description:
      '{ name, prefix?, color? }; simple and full, with or instead of an image; contact always. Default prefix far in simple and contact, fas in full',
  },
  { name: 'text', type: 'string?', description: 'simple and full, rendered as HTML' },
  {
    name: 'cta',
    type: 'CTA?',
    description:
      'simple and contact: href of the whole card, contact also shows the label; full: link below the text',
  },
];

export const alertbannerInputs: InputReference[] = [
  { name: 'item', type: 'AlertItem', description: 'content of the banner, see the fields below' },
];

export const alertItemFields: InputReference[] = [
  {
    name: 'icon',
    type: 'Icon?',
    description: '{ name, prefix? }; default prefix fas, takes the text color',
  },
  { name: 'headline', type: 'string', description: 'shown above the text' },
  { name: 'description', type: 'string', description: 'rendered as HTML' },
  { name: 'cta', type: 'CTA?', description: 'link below the text' },
  {
    name: 'closinglabel',
    type: 'string?',
    description: 'accessible name of the close button, e.g. Close',
  },
  {
    name: 'status',
    type: 'string?',
    description:
      "'error', 'success', 'warning' or 'info': background in that status color, text in the matching text-on-… color. Without it or with another value: secondary",
  },
];
