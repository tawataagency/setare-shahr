import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'lipstick'
  | 'serum'
  | 'cream'
  | 'hair'
  | 'brush'
  | 'foundation'
  | 'palette'
  | 'cleanser';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-lipstick',
    title: 'رز مخملی',
    icon: 'lipstick',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'رژ لب جامد با بافت مخملی و نرم',
        caption: 'ترکیب رنگدانه غنی و حس سبکی روی لب برای آرایش روزمره و مجلسی.',
        accentLabel: 'معرفی محصول',
        targetProductId: 'setareh-velvet-lipstick',
        gradientClass: 'from-[#251034] via-[#4a186d] to-[#1e1029]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ بین رز خاکی، مرجانی و زرشکی',
        caption: 'در صفحه محصول می‌توانید هر کد رنگ را همراه با جلوه نهایی و موجودی نمونه بررسی کنید.',
        accentLabel: 'تنوع رنگ‌بندی',
        targetProductId: 'setareh-velvet-lipstick',
        gradientClass: 'from-[#331447] via-[#5b1888] to-[#231130]',
      },
    ],
  },
  {
    id: 'story-vitc',
    title: 'سرم ویتامین C',
    icon: 'serum',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'شروع روتین صبح با سرم روشن‌کننده',
        caption: 'بافت سبک و زودجذب مناسب استفاده پیش از کرم مرطوب‌کننده و ضدآفتاب.',
        accentLabel: 'مراقبت پوست',
        targetProductId: 'setareh-vitamin-c-serum',
        gradientClass: 'from-[#221230] via-[#3c1957] to-[#1b1026]',
      },
    ],
  },
  {
    id: 'story-cream',
    title: 'آبرسان پوست',
    icon: 'cream',
    slides: [
      {
        id: 'st-3-1',
        headline: 'آبرسان هیالورونیک متناسب با نوع پوست',
        caption: 'موجود در دو فرمول نمونه مغذی برای پوست خشک و ژل‌کرم سبک برای پوست مختلط.',
        accentLabel: 'روتین رطوبت‌رسان',
        targetProductId: 'setareh-hydrating-cream',
        gradientClass: 'from-[#281539] via-[#431d61] to-[#1d1228]',
      },
    ],
  },
  {
    id: 'story-argan',
    title: 'روغن آرگان',
    icon: 'hair',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'درخشش و لطافت ساقه مو بدون سنگینی',
        caption: 'چند قطره روی موی نم‌دار پیش از سشوار، وز و گره‌خوردگی مو را کاهش می‌دهد.',
        accentLabel: 'مراقبت مو',
        targetProductId: 'setareh-argan-elixir',
        gradientClass: 'from-[#23132f] via-[#461b66] to-[#1a0f24]',
      },
    ],
  },
  {
    id: 'story-brushes',
    title: 'ست براش',
    icon: 'brush',
    slides: [
      {
        id: 'st-5-1',
        headline: '۵ براش کاربردی برای میکاپ یکدست',
        caption: 'الیاف نرم و متراکم برای پخش تمیز کرم‌پودر، رژگونه و محو کردن سایه چشم.',
        accentLabel: 'ابزار زیبایی',
        targetProductId: 'setareh-brush-set',
        gradientClass: 'from-[#20122d] via-[#3b1b54] to-[#181022]',
      },
    ],
  },
  {
    id: 'story-foundation',
    title: 'کرم‌پودر مات',
    icon: 'foundation',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پوشانندگی طبیعی با تناژهای متعادل',
        caption: 'از بژ روشن N10 تا گندمی گرم W30 با جلوه مات طبیعی و سبک روی پوست.',
        accentLabel: 'زیرساز آرایش',
        targetProductId: 'setareh-matte-foundation',
        gradientClass: 'from-[#271437] via-[#4b1a6e] to-[#1c1126]',
      },
    ],
  },
  {
    id: 'story-palette',
    title: 'پالت سایه',
    icon: 'palette',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پالت ۹ رنگ نود و رزگلد',
        caption: 'رنگ‌های مات پایه و شاین‌های ظریف برای طراحی آرایش ملایم روزانه تا مجلسی.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'setareh-eyeshadow-palette',
        gradientClass: 'from-[#2c153c] via-[#511a78] to-[#20112b]',
      },
    ],
  },
  {
    id: 'story-cleanser',
    title: 'پاک‌کننده ملایم',
    icon: 'cleanser',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پاک‌سازی آرایش بدون خشکی پوست',
        caption: 'میسلار واتر ملایم مناسب پوست‌های حساس برای مرحله اول شست‌وشوی شبانه.',
        accentLabel: 'بهداشت فردی',
        targetProductId: 'setareh-micellar-cleanser',
        gradientClass: 'from-[#21132e] via-[#3a1953] to-[#191024]',
      },
    ],
  },
];
