export type TeamId =
  | 'CSK'
  | 'MI'
  | 'RCB'
  | 'KKR'
  | 'SRH'
  | 'RR'
  | 'DC'
  | 'PBKS'
  | 'GT'
  | 'LSG';

export interface IPLTeamTheme {
  id: TeamId;
  shortName: string;
  name: string;
  city: string;
  swatchPrimary: string;
  swatchSecondary: string;
  vars: {
    primary: string;
    onPrimary: string;
    primaryContainer: string;
    onPrimaryContainer: string;
    secondary: string;
    onSecondary: string;
    secondaryContainer: string;
    onSecondaryContainer: string;
    surface: string;
    surfaceLow: string;
    surfaceContainer: string;
    surfaceHigh: string;
    outlineVariant: string;
    heroFrom: string;
    heroVia: string;
    heroTo: string;
  };
}

/**
 * Curated light-mode themes for all 10 IPL franchises.
 * Every primary/onPrimary and secondary/onSecondary pairing meets WCAG AA (4.5:1+)
 * while keeping the dominant canvas softly tinted (< 5% saturation) for legibility.
 */
export const IPL_TEAM_THEMES: IPLTeamTheme[] = [
  {
    id: 'CSK',
    shortName: 'CSK',
    name: 'Chennai Super Kings',
    city: 'Chennai',
    swatchPrimary: '#0A3D7A',
    swatchSecondary: '#E6A800',
    vars: {
      primary: '#0A3D7A',
      onPrimary: '#FFFFFF',
      primaryContainer: '#082E5C',
      onPrimaryContainer: '#FFE066',
      secondary: '#E6A800',
      onSecondary: '#1A1400',
      secondaryContainer: '#F5C428',
      onSecondaryContainer: '#1A1400',
      surface: '#FCFBF4',
      surfaceLow: '#F6F1DC',
      surfaceContainer: '#EFE8CA',
      surfaceHigh: '#E7DDB6',
      outlineVariant: '#D4CCA8',
      heroFrom: 'rgba(10, 42, 86, 0.94)',
      heroVia: 'rgba(10, 61, 122, 0.78)',
      heroTo: 'rgba(166, 118, 0, 0.56)',
    },
  },
  {
    id: 'MI',
    shortName: 'MI',
    name: 'Mumbai Indians',
    city: 'Mumbai',
    swatchPrimary: '#004BA0',
    swatchSecondary: '#D4A017',
    vars: {
      primary: '#004BA0',
      onPrimary: '#FFFFFF',
      primaryContainer: '#003573',
      onPrimaryContainer: '#F3D27A',
      secondary: '#D4A017',
      onSecondary: '#161100',
      secondaryContainer: '#E6B838',
      onSecondaryContainer: '#161100',
      surface: '#F5F8FC',
      surfaceLow: '#EBF1F9',
      surfaceContainer: '#E1EAF5',
      surfaceHigh: '#D6E2F0',
      outlineVariant: '#C0CCE0',
      heroFrom: 'rgba(0, 34, 78, 0.95)',
      heroVia: 'rgba(0, 75, 160, 0.76)',
      heroTo: 'rgba(0, 48, 108, 0.52)',
    },
  },
  {
    id: 'RCB',
    shortName: 'RCB',
    name: 'Royal Challengers Bengaluru',
    city: 'Bengaluru',
    swatchPrimary: '#B5121B',
    swatchSecondary: '#1C1917',
    vars: {
      primary: '#B5121B',
      onPrimary: '#FFFFFF',
      primaryContainer: '#8C0D14',
      onPrimaryContainer: '#FCD5A0',
      secondary: '#1C1917',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#292524',
      onSecondaryContainer: '#FFFFFF',
      surface: '#FCF7F7',
      surfaceLow: '#F5ECEC',
      surfaceContainer: '#EDE0E0',
      surfaceHigh: '#E4D4D4',
      outlineVariant: '#D6C2C2',
      heroFrom: 'rgba(28, 10, 12, 0.95)',
      heroVia: 'rgba(138, 14, 21, 0.78)',
      heroTo: 'rgba(40, 18, 16, 0.55)',
    },
  },
  {
    id: 'KKR',
    shortName: 'KKR',
    name: 'Kolkata Knight Riders',
    city: 'Kolkata',
    swatchPrimary: '#3A225D',
    swatchSecondary: '#D4A017',
    vars: {
      primary: '#3A225D',
      onPrimary: '#FFFFFF',
      primaryContainer: '#281642',
      onPrimaryContainer: '#F5D675',
      secondary: '#D4A017',
      onSecondary: '#1A1300',
      secondaryContainer: '#E5B530',
      onSecondaryContainer: '#1A1300',
      surface: '#F9F7FC',
      surfaceLow: '#F1ECF7',
      surfaceContainer: '#E8E1F2',
      surfaceHigh: '#DED4EC',
      outlineVariant: '#CBBFE0',
      heroFrom: 'rgba(32, 16, 56, 0.95)',
      heroVia: 'rgba(58, 34, 93, 0.78)',
      heroTo: 'rgba(92, 58, 128, 0.52)',
    },
  },
  {
    id: 'SRH',
    shortName: 'SRH',
    name: 'Sunrisers Hyderabad',
    city: 'Hyderabad',
    swatchPrimary: '#C2410C',
    swatchSecondary: '#1F2937',
    vars: {
      primary: '#C2410C',
      onPrimary: '#FFFFFF',
      primaryContainer: '#9A3412',
      onPrimaryContainer: '#FED7AA',
      secondary: '#1F2937',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#374151',
      onSecondaryContainer: '#FFFFFF',
      surface: '#FCF8F5',
      surfaceLow: '#F7EFE8',
      surfaceContainer: '#F0E4DA',
      surfaceHigh: '#E8D7CA',
      outlineVariant: '#D8C5B8',
      heroFrom: 'rgba(31, 20, 14, 0.95)',
      heroVia: 'rgba(154, 52, 18, 0.78)',
      heroTo: 'rgba(194, 65, 12, 0.48)',
    },
  },
  {
    id: 'RR',
    shortName: 'RR',
    name: 'Rajasthan Royals',
    city: 'Jaipur',
    swatchPrimary: '#C2185B',
    swatchSecondary: '#003A8C',
    vars: {
      primary: '#C2185B',
      onPrimary: '#FFFFFF',
      primaryContainer: '#941145',
      onPrimaryContainer: '#FCE4EC',
      secondary: '#003A8C',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#0C4EA8',
      onSecondaryContainer: '#FFFFFF',
      surface: '#FCF6F9',
      surfaceLow: '#F6EBF1',
      surfaceContainer: '#EFE0E8',
      surfaceHigh: '#E6D2DD',
      outlineVariant: '#D6BCCB',
      heroFrom: 'rgba(0, 32, 82, 0.94)',
      heroVia: 'rgba(156, 20, 74, 0.76)',
      heroTo: 'rgba(194, 24, 91, 0.50)',
    },
  },
  {
    id: 'DC',
    shortName: 'DC',
    name: 'Delhi Capitals',
    city: 'Delhi',
    swatchPrimary: '#004C93',
    swatchSecondary: '#C8102E',
    vars: {
      primary: '#004C93',
      onPrimary: '#FFFFFF',
      primaryContainer: '#00366A',
      onPrimaryContainer: '#BFD9F8',
      secondary: '#C8102E',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#DC263E',
      onSecondaryContainer: '#FFFFFF',
      surface: '#F6F9FC',
      surfaceLow: '#ECF2F8',
      surfaceContainer: '#E2EBF4',
      surfaceHigh: '#D7E3EF',
      outlineVariant: '#C0CCE0',
      heroFrom: 'rgba(0, 38, 76, 0.95)',
      heroVia: 'rgba(0, 76, 147, 0.76)',
      heroTo: 'rgba(160, 18, 42, 0.52)',
    },
  },
  {
    id: 'PBKS',
    shortName: 'PBKS',
    name: 'Punjab Kings',
    city: 'Mullanpur',
    swatchPrimary: '#B91C1C',
    swatchSecondary: '#334155',
    vars: {
      primary: '#B91C1C',
      onPrimary: '#FFFFFF',
      primaryContainer: '#991B1B',
      onPrimaryContainer: '#FECACA',
      secondary: '#334155',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#475569',
      onSecondaryContainer: '#FFFFFF',
      surface: '#FCF7F7',
      surfaceLow: '#F6EDED',
      surfaceContainer: '#EFE2E2',
      surfaceHigh: '#E6D6D6',
      outlineVariant: '#D6C2C2',
      heroFrom: 'rgba(56, 12, 16, 0.95)',
      heroVia: 'rgba(153, 27, 27, 0.76)',
      heroTo: 'rgba(71, 85, 105, 0.54)',
    },
  },
  {
    id: 'GT',
    shortName: 'GT',
    name: 'Gujarat Titans',
    city: 'Ahmedabad',
    swatchPrimary: '#1B2A4A',
    swatchSecondary: '#C59B27',
    vars: {
      primary: '#1B2A4A',
      onPrimary: '#FFFFFF',
      primaryContainer: '#111C33',
      onPrimaryContainer: '#E9CE7C',
      secondary: '#C59B27',
      onSecondary: '#141106',
      secondaryContainer: '#D8B243',
      onSecondaryContainer: '#141106',
      surface: '#F6F8FB',
      surfaceLow: '#EDF1F6',
      surfaceContainer: '#E3E9F0',
      surfaceHigh: '#D8E0EA',
      outlineVariant: '#C2CCD9',
      heroFrom: 'rgba(14, 24, 44, 0.95)',
      heroVia: 'rgba(27, 42, 74, 0.80)',
      heroTo: 'rgba(140, 110, 28, 0.45)',
    },
  },
  {
    id: 'LSG',
    shortName: 'LSG',
    name: 'Lucknow Super Giants',
    city: 'Lucknow',
    swatchPrimary: '#0369A1',
    swatchSecondary: '#C2410C',
    vars: {
      primary: '#0369A1',
      onPrimary: '#FFFFFF',
      primaryContainer: '#075985',
      onPrimaryContainer: '#BAE6FD',
      secondary: '#C2410C',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#EA580C',
      onSecondaryContainer: '#FFFFFF',
      surface: '#F4F9FC',
      surfaceLow: '#E9F3F8',
      surfaceContainer: '#DDEBF3',
      surfaceHigh: '#D0E3EE',
      outlineVariant: '#BCD1DF',
      heroFrom: 'rgba(4, 48, 78, 0.95)',
      heroVia: 'rgba(3, 105, 161, 0.74)',
      heroTo: 'rgba(194, 65, 12, 0.48)',
    },
  },
];

export const DEFAULT_TEAM_ID: TeamId = 'MI';

export function getTeamTheme(teamId: TeamId | null | undefined): IPLTeamTheme {
  return IPL_TEAM_THEMES.find((t) => t.id === teamId) ?? IPL_TEAM_THEMES[1];
}

export function applyTeamTheme(teamId: TeamId): void {
  const theme = getTeamTheme(teamId);
  const root = document.documentElement;
  root.setAttribute('data-team', theme.id);
  root.style.setProperty('--color-light-primary', theme.vars.primary);
  root.style.setProperty('--color-light-on-primary', theme.vars.onPrimary);
  root.style.setProperty('--color-light-primary-container', theme.vars.primaryContainer);
  root.style.setProperty('--color-light-on-primary-container', theme.vars.onPrimaryContainer);
  root.style.setProperty('--color-light-secondary', theme.vars.secondary);
  root.style.setProperty('--color-light-on-secondary', theme.vars.onSecondary);
  root.style.setProperty('--color-light-secondary-container', theme.vars.secondaryContainer);
  root.style.setProperty('--color-light-on-secondary-container', theme.vars.onSecondaryContainer);
  root.style.setProperty('--color-light-background', theme.vars.surface);
  root.style.setProperty('--color-light-surface', theme.vars.surface);
  root.style.setProperty('--color-light-surface-bright', theme.vars.surface);
  root.style.setProperty('--color-light-surface-container-low', theme.vars.surfaceLow);
  root.style.setProperty('--color-light-surface-container', theme.vars.surfaceContainer);
  root.style.setProperty('--color-light-surface-container-high', theme.vars.surfaceHigh);
  root.style.setProperty('--color-light-outline-variant', theme.vars.outlineVariant);
  root.style.setProperty('--team-hero-from', theme.vars.heroFrom);
  root.style.setProperty('--team-hero-via', theme.vars.heroVia);
  root.style.setProperty('--team-hero-to', theme.vars.heroTo);
}
