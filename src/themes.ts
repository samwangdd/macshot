export interface ThemeGradientStop {
  offset: number;
  color: string;
  opacity?: number;
}

export interface Theme {
  name: string;
  description: string;
  stops: ThemeGradientStop[];
  angle?: number;
}

export const themes: Record<string, Theme> = {
  sonoma: {
    name: 'sonoma',
    description: 'macOS Sonoma — vivid pink to coral-orange gradient',
    angle: 135,
    stops: [
      { offset: 0, color: '#9d238c' },
      { offset: 0.34, color: '#d63673' },
      { offset: 0.7, color: '#f4544f' },
      { offset: 1, color: '#ff7a2f' },
    ],
  },
  ventura: {
    name: 'ventura',
    description: 'macOS Ventura — aqua green to deep teal gradient',
    angle: 160,
    stops: [
      { offset: 0, color: '#5bcf97' },
      { offset: 0.28, color: '#43b48f' },
      { offset: 0.65, color: '#358b87' },
      { offset: 1, color: '#256c76' },
    ],
  },
  monterey: {
    name: 'monterey',
    description: 'macOS Monterey — soft mauve to lavender gradient',
    angle: 140,
    stops: [
      { offset: 0, color: '#cc95b4' },
      { offset: 0.32, color: '#bc8fb9' },
      { offset: 0.7, color: '#9a7abe' },
      { offset: 1, color: '#7b66b8' },
    ],
  },
  sequoia: {
    name: 'sequoia',
    description: 'macOS Sequoia — bright blue to indigo gradient',
    angle: 145,
    stops: [
      { offset: 0, color: '#2f7acd' },
      { offset: 0.3, color: '#2b69c4' },
      { offset: 0.68, color: '#3152b5' },
      { offset: 1, color: '#3346a9' },
    ],
  },
  sunset: {
    name: 'sunset',
    description: 'Warm sunset — peach to bright pink gradient',
    angle: 135,
    stops: [
      { offset: 0, color: '#ffb37c' },
      { offset: 0.28, color: '#ffab8e' },
      { offset: 0.62, color: '#ff8ea8' },
      { offset: 1, color: '#f56fb2' },
    ],
  },
  ocean: {
    name: 'ocean',
    description: 'Deep ocean — moody navy gradient',
    angle: 180,
    stops: [
      { offset: 0, color: '#2d4460' },
      { offset: 0.38, color: '#253b56' },
      { offset: 0.75, color: '#22354f' },
      { offset: 1, color: '#1f3047' },
    ],
  },
};

export function getTheme(name: string): Theme {
  const theme = themes[name];
  if (!theme) {
    const available = Object.keys(themes).join(', ');
    throw new Error(`Unknown theme "${name}". Available themes: ${available}`);
  }
  return theme;
}

export function listThemes(): void {
  console.log('Available themes:\n');
  for (const t of Object.values(themes)) {
    console.log(`  ${t.name.padEnd(12)} ${t.description}`);
  }
}
