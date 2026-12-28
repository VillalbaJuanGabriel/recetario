import { createElement } from 'react';

// Iconos SVG equivalentes a los usados en el recetario original.
// Mantienen los mismos trazos, tamaños y clases que la versión compilada.

const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

function Icon({ name, iconNode, size = 24, color = 'currentColor', strokeWidth = 2, className = '', ...rest }) {
  return (
    <svg
      {...svgProps}
      width={size}
      height={size}
      stroke={color}
      strokeWidth={strokeWidth}
      className={`lucide lucide-${kebab(name)} ${className}`.trim()}
      {...rest}
    >
      {iconNode.map(([tag, props], index) => createElement(tag, { key: props.key ?? index, ...props }))}
    </svg>
  );
}

export const ArrowLeft = (props) => (
  <Icon
    name="ArrowLeft"
    iconNode={[
      ['path', { d: 'm12 19-7-7 7-7', key: '1l729n' }],
      ['path', { d: 'M19 12H5', key: 'x3x0zl' }],
    ]}
    {...props}
  />
);

export const BookOpen = (props) => (
  <Icon
    name="BookOpen"
    iconNode={[
      ['path', { d: 'M12 7v14', key: '1akyts' }],
      [
        'path',
        {
          d: 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
          key: 'ruj8y',
        },
      ],
    ]}
    {...props}
  />
);

export const Check = (props) => (
  <Icon name="Check" iconNode={[['path', { d: 'M20 6 9 17l-5-5', key: '1gmf2c' }]]} {...props} />
);

export const ChefHat = (props) => (
  <Icon
    name="ChefHat"
    iconNode={[
      [
        'path',
        {
          d: 'M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z',
          key: '1qvrer',
        },
      ],
      ['path', { d: 'M6 17h12', key: '1jwigz' }],
    ]}
    {...props}
  />
);

export const ChevronDown = (props) => (
  <Icon name="ChevronDown" iconNode={[['path', { d: 'm6 9 6 6 6-6', key: 'qrunsl' }]]} {...props} />
);

export const Clock3 = (props) => (
  <Icon
    name="Clock3"
    iconNode={[
      ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
      ['polyline', { points: '12 6 12 12 16.5 12', key: '1aq6pp' }],
    ]}
    {...props}
  />
);

export const Heart = (props) => (
  <Icon
    name="Heart"
    iconNode={[
      [
        'path',
        {
          d: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
          key: 'c3ymky',
        },
      ],
    ]}
    {...props}
  />
);

export const Search = (props) => (
  <Icon
    name="Search"
    iconNode={[
      ['circle', { cx: '11', cy: '11', r: '8', key: '4ej97u' }],
      ['path', { d: 'm21 21-4.3-4.3', key: '1qie3q' }],
    ]}
    {...props}
  />
);

export const ShieldCheck = (props) => (
  <Icon
    name="ShieldCheck"
    iconNode={[
      [
        'path',
        {
          d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
          key: 'oel41y',
        },
      ],
      ['path', { d: 'm9 12 2 2 4-4', key: 'dzmm74' }],
    ]}
    {...props}
  />
);

export const Sparkles = (props) => (
  <Icon
    name="Sparkles"
    iconNode={[
      [
        'path',
        {
          d: 'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z',
          key: '4pj2yx',
        },
      ],
      ['path', { d: 'M20 3v4', key: '1olli1' }],
      ['path', { d: 'M22 5h-4', key: '1gvqau' }],
      ['path', { d: 'M4 17v2', key: 'vumght' }],
      ['path', { d: 'M5 18H3', key: 'zchphs' }],
    ]}
    {...props}
  />
);

export const Users = (props) => (
  <Icon
    name="Users"
    iconNode={[
      ['path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', key: '1yyitq' }],
      ['circle', { cx: '9', cy: '7', r: '4', key: 'nufk8' }],
      ['path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87', key: 'kshegd' }],
      ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75', key: '1da9ce' }],
    ]}
    {...props}
  />
);

export const WheatOff = (props) => (
  <Icon
    name="WheatOff"
    iconNode={[
      ['path', { d: 'm2 22 10-10', key: '28ilpk' }],
      ['path', { d: 'm16 8-1.17 1.17', key: '1qqm82' }],
      ['path', { d: 'M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z', key: '1rdhi6' }],
      ['path', { d: 'm8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97', key: '4wz8re' }],
      ['path', { d: 'M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62', key: 'rves66' }],
      ['path', { d: 'M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z', key: '19rau1' }],
      ['path', { d: 'M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z', key: 'tc8ph9' }],
      ['path', { d: 'm16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98', key: 'ak46r' }],
      ['path', { d: 'M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28', key: '1tw520' }],
      ['line', { x1: '2', x2: '22', y1: '2', y2: '22', key: 'a6p6uj' }],
    ]}
    {...props}
  />
);
