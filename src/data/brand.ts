export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  goldSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'setareh-shahr',
  persianName: 'ستاره شهر',
  latinName: '',
  domainTitle: 'محصولات آرایشی، بهداشتی و مراقبت از پوست و مو',
  slogan: 'زیبایی طبیعی، با انتخاب آگاهانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی ستاره شهر برای معرفی محصولات آرایشی، بهداشتی و مراقبت از پوست و مو همراه با راهنماهای انتخاب و ترفندهای کاربردی زیبایی.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها و شرایط خرید نمونهاند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/792596334_18060549764781110_7620437987312213860_n_ea41fd91.jpg`,
  palette: {
    primary: '#5b1888',
    primaryHover: '#47116b',
    primarySoft: 'rgba(91, 24, 136, 0.1)',
    secondary: '#9a6b16',
    goldSoft: '#f3d27a',
    background: '#faf8fc',
    surface: '#ffffff',
    surfaceAlt: '#f3eef7',
    text: '#1c1424',
    muted: '#645873',
    border: '#e6dfed',
    dark: '#1d1426',
    darkElevated: '#291d36',
  },
  searchKeywords: [
    'رژ لب مخملی',
    'سرم ویتامین C',
    'کرم آبرسان',
    'روغن آرگان مو',
    'ست براش آرایشی',
    'پالت سایه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-gold-soft', palette.goldSoft);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
