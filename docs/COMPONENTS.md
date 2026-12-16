# Components

Each component has its own entry point. Add it to `imports` of your standalone component. The setup from the README (Font Awesome stylesheet, theme) must be done first.

## Contents

- [Icon](#icon)
- [Link](#link): [CTA](#cta), [Variants](#variants)

## Icon

```ts
import { IconComponent } from 'pumpkin-library/icon';
```

```html
<pumpkin-lib-icon iconName="gear" />
<pumpkin-lib-icon iconName="github" iconPrefix="fab" color="var(--color-accent)" />
```

| Input | Type | Default | Description |
|---|---|---|---|
| `iconName` | `string` | – | Font Awesome name without `fa-`, e.g. `gear`. Without a name, a warning triangle is shown and the console logs a warning. |
| `iconPrefix` | `string` | `'fas'` | `fas` solid, `far` regular, `fab` brands. Unknown values fall back to regular. |
| `color` | `string` | – | Any CSS color. Without it, the icon takes the text color. |

- Icons: Font Awesome Free 7.2.0, styles solid, regular and brands.
- The icon is hidden from screen readers (`aria-hidden="true"`). Put visible text next to it, or use the link variant `icon`, which adds the label.
- The type `Icon` (`{ name, prefix?, color? }`) is exported from `pumpkin-library/icon`.

## Link

```ts
import { CTA, LinkComponent } from 'pumpkin-library/link';

protected readonly recipes: CTA = { label: 'All recipes', href: '/recipes', type: 'internal' };
```

```html
<pumpkin-lib-link [item]="recipes" variant="button-primary" />
```

| Input | Type | Default | Description |
|---|---|---|---|
| `item` | `CTA` | required | the link data, see below |
| `variant` | `LinkVariant` | `'text'` | the look, see below |

### CTA

| Field | Type | Required | Description |
|---|---|---|---|
| `label` | `string` | yes | link text; with the variant `icon` the accessible name and tooltip |
| `href` | `string` | yes | route for `internal`, URL for `external` |
| `type` | `'internal' \| 'external'` | yes | `internal`: Angular router, same tab. `external`: new tab with `rel="noopener noreferrer"` |
| `fragment` | `string` | no | `internal` only: jumps to the element with this id |
| `icon` | `Icon` | no | `{ name, prefix?, color? }` as on the Icon component; `prefix` defaults to `fas` |
| `iconPosition` | `'left' \| 'right'` | no | default `right` |

### Variants

| `variant` | Look |
|---|---|
| `text` | text with an optional icon; on hover the icon moves right and an accent glow appears |
| `inline` | underlined link inside running text, in the text color |
| `icon` | icon only, 2rem; the CTA needs an `icon` |
| `button-primary` | filled in `primary`, text in `text-on-primary` |
| `button-secondary` | transparent with a border in `primary`, text in `text-primary` |

- Internal links need the Angular router (`provideRouter`).
- Focus ring in `--color-focus`.
- In a flex or grid container, the element is full width below `mobile-medium` (761px) and content width from there. The link itself keeps its content width.
