export const families = [
  {
    name: 'Controls', slug: 'controls', description: 'Buttons, selection and value input.',
    components: [
      { slug: 'button', name: 'Button', description: 'Trigger an action with a standard, primary or ghost button.', usage: 'Read clicked() in the frame that declares the button. Set disabled(true) when the action is unavailable.' },
      { slug: 'checkbox', name: 'Checkbox', description: 'Toggle a labeled boolean option.', usage: 'Pass a mutable boolean. Plico updates the value when the checkbox is activated.' },
      { slug: 'select', name: 'Select', description: 'Pick one value from an anchored options menu.', usage: 'Keep PopoverState across frames and give each SelectOption a stable key.' },
      { slug: 'slider', name: 'Slider', description: 'Adjust a numeric value across a bounded range.', usage: 'Pass the inclusive range and a mutable value. Arrow keys can adjust the focused slider.' },
      { slug: 'switch', name: 'Switch', description: 'Turn an immediately applied setting on or off.', usage: 'Bind the switch to a mutable boolean and use its label to name the setting.' },
    ],
  },
  {
    name: 'Navigation', slug: 'navigation', description: 'Move between related views.',
    components: [
      { slug: 'tabs', name: 'Tabs', description: 'Choose a view within a group of related pages.', usage: 'Use the selected index to decide which panel to declare. The tab bar handles arrow-key navigation.' },
    ],
  },
  {
    name: 'Collections', slug: 'collections', description: 'Display and select rows of data.',
    components: [
      { slug: 'table', name: 'Table', description: 'Render aligned columns with selectable rows.', usage: 'Use the same column definitions for the header and rows. Scope each row with a stable data key.' },
    ],
  },
  {
    name: 'Feedback', slug: 'feedback', description: 'Show concise labels and status.',
    components: [
      { slug: 'badge', name: 'Badge', description: 'Display a short status or category inside a compact pill.', usage: 'Use badge for neutral text and badge_tone when the label represents a semantic status.' },
    ],
  },
  {
    name: 'Materials', slug: 'materials', description: 'Render translucent surfaces over live content.',
    components: [
      { slug: 'liquid-glass', name: 'Liquid Glass', description: 'Sample the painted backdrop through a translucent surface.', usage: 'Apply LiquidGlass to a layout or control with material(). Paint the content to sample before declaring the glass surface.' },
    ],
  },
];

export const components = families.flatMap((family) => family.components);
