import type { CategoryId } from './categories';

import vitaminCSerumImg from '../assets/images/product_vitamin_c_serum_1796137694205.jpg';
import hydratingCreamImg from '../assets/images/product_hydrating_cream_1796137695153.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796137695907.jpg';
import arganHairOilImg from '../assets/images/product_argan_hair_oil_1796137695637.jpg';
import makeupBrushesImg from '../assets/images/product_makeup_brushes_1796137696988.jpg';
import foundationSvg from '../assets/images/product_foundation.svg';
import eyeshadowPaletteSvg from '../assets/images/product_eyeshadow_palette.svg';
import mascaraSvg from '../assets/images/product_mascara.svg';
import hairMaskSvg from '../assets/images/product_hair_mask.svg';
import micellarCleanserSvg from '../assets/images/product_micellar_cleanser.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  subtitleModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'setareh-velvet-lipstick',
    title: 'رژ لب جامد مخملی ستاره شهر سری رز نرم (نمونه)',
    subtitleModel: 'کد رنگ ۱۰۴ تا ۳۰۵ · بافت مخملی',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'رژ لب جامد با رنگدانه غنی، بافت نرم مخملی بدون ایجاد خشکی روی لب و پوشش یکنواخت در یک حرکت.',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب کد رنگ، جلوه نهایی و وضعیت موجودی در فروشگاه ستاره شهر طراحی شده است. فرمولاسیون فرضی آن با تمرکز بر نرمی لب و پخش یکنواخت رنگدانه برای استفاده روزانه و مجلسی تعریف شده است.',
    variants: [
      {
        id: 'lip-dusty-rose-104',
        label: 'رز خاکی شماره ۱۰۴ · ۳.۸ گرم',
        colorName: 'رز خاکی (۱۰۴)',
        colorHex: '#a8656b',
        optionGroupLabel: 'نوع جلوه و وزن',
        optionValue: 'مات مخملی · ۳.۸ گرم',
        price: 420000,
        originalPrice: 490000,
        stock: 14,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-warm-coral-208',
        label: 'مرجانی گرم شماره ۲۰۸ · ۳.۸ گرم',
        colorName: 'مرجانی گرم (۲۰۸)',
        colorHex: '#c8645a',
        optionGroupLabel: 'نوع جلوه و وزن',
        optionValue: 'ساتن نرم · ۳.۸ گرم',
        price: 435000,
        originalPrice: 490000,
        stock: 7,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-deep-berry-305',
        label: 'زرشکی توتی شماره ۳۰۵ · ۳.۸ گرم',
        colorName: 'زرشکی توتی (۳۰۵)',
        colorHex: '#7c2944',
        optionGroupLabel: 'نوع جلوه و وزن',
        optionValue: 'مات مخملی · ۳.۸ گرم',
        price: 450000,
        stock: 0,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رژ لب جامد (اطلاعات نمونه پیش‌نمایش)' },
      { label: 'جلوه نهایی', value: 'مات مخملی / ساتن نرم بسته به کد انتخابی' },
      { label: 'وزن خالص', value: '۳.۸ گرم' },
      { label: 'پوشش‌دهی', value: 'کامل و یکنواخت بدون پوسته‌پوسته‌شدن' },
      { label: 'پیشنهاد استفاده', value: 'پیش از استفاده، لایه‌برداری ملایم و بالم لب توصیه می‌شود' },
    ],
    faqs: [
      {
        question: 'کدام رنگ برای آرایش روزمره و طبیعی مناسب‌تر است؟',
        answer: 'رنگ رز خاکی شماره ۱۰۴ به‌دلیل تناژ خنثی و ملایم، برای استفاده روزمره با اکثر رنگ‌های پوست هماهنگ می‌شود.',
      },
      {
        question: 'چطور ماندگاری رژ لب را در طول روز بیشتر کنیم؟',
        answer: 'استفاده از مداد لب هم‌رنگ در زیرساز و زدن یک لایه نازک دستمال کاغذی بین دو لایه رژ، ماندگاری را افزایش می‌دهد.',
      },
    ],
  },
  {
    id: 'setareh-vitamin-c-serum',
    title: 'سرم روشن‌کننده ویتامین C و نیاسینامید (نمونه)',
    subtitleModel: 'بطری شیشه‌ای کهربایی · روتین صبح',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: vitaminCSerumImg,
    gallery: [vitaminCSerumImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرم سبک با جذب سریع مناسب روتین صبحگاهی، کمک به شفافیت ظاهری پوست و کاهش تیرگی‌های سطحی.',
    fullDescription:
      'سرم نمونه ویتامین C برای نمایش جزئیات کالاهای مراقبت از پوست طراحی شده است. بطری شیشه‌ای تیره در این طراحی نمونه به محافظت فرمولاسیون در برابر نور کمک می‌کند و بافت سبک آن پیش از کرم مرطوب‌کننده و ضدآفتاب به‌راحتی جذب می‌شود.',
    variants: [
      {
        id: 'vitc-30ml-amber',
        label: 'بطری ۳۰ میلی‌لیتر · قطره‌چکان',
        colorName: 'سرم کهربایی شفاف',
        colorHex: '#b45309',
        optionGroupLabel: 'حجم و بسته‌بندی',
        optionValue: '۳۰ میلی‌لیتر · قطره‌چکان',
        price: 680000,
        originalPrice: 790000,
        stock: 12,
        image: vitaminCSerumImg,
      },
      {
        id: 'vitc-50ml-pro',
        label: 'بطری ۵۰ میلی‌لیتر · اقتصادی',
        colorName: 'سرم کهربایی غلیظ‌تر',
        colorHex: '#92400e',
        optionGroupLabel: 'حجم و بسته‌بندی',
        optionValue: '۵۰ میلی‌لیتر · قطره‌چکان',
        price: 960000,
        stock: 5,
        image: vitaminCSerumImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم مراقبت روزانه صورت (نمونه)' },
      { label: 'حجم', value: '۳۰ یا ۵۰ میلی‌لیتر' },
      { label: 'نوع پوست مناسب', value: 'انواع پوست، به‌ویژه پوست‌های کدر و نیازمند شفافیت' },
      { label: 'بافت', value: 'سبک و غیرچرب با جذب سریع' },
      { label: 'زمان مصرف پیشنهادی', value: 'صبح پیش از مرطوب‌کننده و ضدآفتاب، روی پوست تمیز' },
    ],
    faqs: [
      {
        question: 'آیا بعد از سرم ویتامین C باید ضدآفتاب زد؟',
        answer: 'بله، در روتین صبح استفاده از ضدآفتاب مناسب بعد از جذب سرم و مرطوب‌کننده ضروری است.',
      },
      {
        question: 'در جای گرم یا آفتابی نگهداری شود؟',
        answer: 'خیر، برای حفظ پایداری سرم بهتر است در محیط خنک و دور از نور مستقیم خورشید قرار گیرد.',
      },
    ],
  },
  {
    id: 'setareh-hydrating-cream',
    title: 'کرم آبرسان و مرطوب‌کننده هیالورونیک ستاره شهر (نمونه)',
    subtitleModel: 'جار شیشه مات · ۵۰ میلی‌لیتر',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: hydratingCreamImg,
    gallery: [hydratingCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کرم آبرسان روز و شب با بافت مخملی برای حفظ رطوبت لایه سطحی پوست و آماده‌سازی پیش از آرایش.',
    fullDescription:
      'کرم آبرسان نمونه در دو نسخه برای پوست‌های نرمال تا خشک و پوست‌های مختلط تا چرب تعریف شده است تا در صفحه محصول امکان انتخاب نسخه متناسب با نوع پوست نمایش داده شود.',
    variants: [
      {
        id: 'cream-rich-50ml',
        label: 'پوست نرمال تا خشک · ۵۰ میلی‌لیتر',
        colorName: 'فرمول مغذی (خشک)',
        colorHex: '#e7dfd3',
        optionGroupLabel: 'نوع پوست و حجم',
        optionValue: 'پوست نرمال تا خشک · ۵۰ میلی‌لیتر',
        price: 540000,
        originalPrice: 620000,
        stock: 16,
        image: hydratingCreamImg,
      },
      {
        id: 'cream-oilfree-50ml',
        label: 'پوست مختلط تا چرب · ۵۰ میلی‌لیتر',
        colorName: 'فرمول ژل‌کرم سبک',
        colorHex: '#d5cdc0',
        optionGroupLabel: 'نوع پوست و حجم',
        optionValue: 'فاقد چربی · ۵۰ میلی‌لیتر',
        price: 560000,
        stock: 9,
        image: hydratingCreamImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کرم مرطوب‌کننده و آبرسان صورت (نمونه)' },
      { label: 'حجم', value: '۵۰ میلی‌لیتر' },
      { label: 'جلوه روی پوست', value: 'نرم و شاداب بدون حس سنگینی یا چسبندگی' },
      { label: 'کاربرد پیش از میکاپ', value: 'مناسب به‌عنوان زیرساز رطوبتی پیش از کرم‌پودر' },
    ],
    faqs: [
      {
        question: 'کدام نسخه برای استفاده زیر کرم‌پودر مناسب‌تر است؟',
        answer: 'برای پوست‌های چرب نسخه فاقد چربی و برای پوست‌های خشک نسخه مغذی از ماسیدگی کرم‌پودر جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'setareh-argan-elixir',
    title: 'روغن موی آرگان طلایی بدون ایجاد چربی (نمونه)',
    subtitleModel: 'الکسیر ترمیمی ساقه مو · ۵۰ و ۱۰۰ میل',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: arganHairOilImg,
    gallery: [arganHairOilImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'روغن سبک ساقه مو با پمپ دقیق برای کاهش وز، افزایش شانه‌پذیری و محافظت در برابر خشکی سشوار.',
    fullDescription:
      'روغن موی آرگان نمونه با بافت سبک برای ساقه و نوک موها طراحی شده است. استفاده از دو تا سه قطره روی موی نم‌دار پیش از براشینگ یا روی موی خشک به لطافت و درخشش طبیعی تارهای مو کمک می‌کند.',
    variants: [
      {
        id: 'argan-50ml',
        label: 'حجم ۵۰ میلی‌لیتر · پمپی',
        colorName: 'طلایی سبک',
        colorHex: '#d97706',
        optionGroupLabel: 'حجم بطری',
        optionValue: '۵۰ میلی‌لیتر · بطری شیشه‌ای',
        price: 490000,
        originalPrice: 570000,
        stock: 18,
        image: arganHairOilImg,
      },
      {
        id: 'argan-100ml',
        label: 'حجم ۱۰۰ میلی‌لیتر · سالنی',
        colorName: 'طلایی طلایی‌فام',
        colorHex: '#b45309',
        optionGroupLabel: 'حجم بطری',
        optionValue: '۱۰۰ میلی‌لیتر · بطری شیشه‌ای',
        price: 830000,
        stock: 6,
        image: arganHairOilImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم روغنی مراقبت از ساقه مو (نمونه)' },
      { label: 'نوع موی مناسب', value: 'موهای خشک، رنگ‌شده، وز و مستعد موخوره' },
      { label: 'حجم', value: '۵۰ یا ۱۰۰ میلی‌لیتر' },
      { label: 'روش مصرف', value: '۲ تا ۳ پمپ روی ساقه و نوک موی نم‌دار (دور از ریشه)' },
    ],
    faqs: [
      {
        question: 'آیا این روغن باعث چرب شدن ریشه مو می‌شود؟',
        answer: 'در صورتی که فقط به ساقه و پایین موها زده شود، بدون ایجاد سنگینی یا چربی جذب مو می‌شود.',
      },
    ],
  },
  {
    id: 'setareh-brush-set',
    title: 'ست ۵ عددی براش آرایشی الیاف نرم دسته شامپاینی (نمونه)',
    subtitleModel: 'براش پودر، رژگونه، کرم‌پودر و سایه',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'tools',
    categoryLabel: 'براش و ابزار زیبایی',
    image: makeupBrushesImg,
    gallery: [makeupBrushesImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست کامل ۵ عددی شامل براش پودر، کرم‌پودر، کانتور، محوکننده سایه و جزئیات چشم با الیاف متراکم.',
    fullDescription:
      'ست براش ۵ عددی ستاره شهر با الیاف مصنوعی لطیف و بدون ریزش، برای پخش یکنواخت محصولات پودری و کرمی روی پوست مناسب است. دسته‌های خوش‌دست شامپاینی کنترل دقیقی هنگام میکاپ ایجاد می‌کنند.',
    variants: [
      {
        id: 'brush-5pc-std',
        label: 'ست ۵ عددی استاندارد · شامپاینی',
        colorName: 'شامپاینی کلاسیک',
        colorHex: '#c4b199',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۵ عدد براش اصلی',
        price: 740000,
        originalPrice: 860000,
        stock: 11,
        image: makeupBrushesImg,
      },
      {
        id: 'brush-5pc-pouch',
        label: 'ست ۵ عددی به همراه کیف نگهداری',
        colorName: 'شامپاینی + کیف مخملی',
        colorHex: '#a38f78',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۵ عدد براش + کیف مسافرتی',
        price: 890000,
        stock: 5,
        image: makeupBrushesImg,
      },
    ],
    specs: [
      { label: 'نوع ابزار', value: 'ست براش آرایشی صورت و چشم (نمونه)' },
      { label: 'تعداد اقلام', value: '۵ براش کاربردی (۳ براش صورت + ۲ براش چشم)' },
      { label: 'جنس الیاف', value: 'الیاف مصنوعی نرم و متراکم مناسب مواد پودری و کرمی' },
      { label: 'شست‌وشو', value: 'قابل شست‌وشو با شوینده ملایم و خشک‌کردن در حالت افقی' },
    ],
    faqs: [
      {
        question: 'هر چند وقت یک‌بار باید براش‌های آرایشی را شست؟',
        answer: 'براش‌های کرم‌پودر و کانسیلر هفته‌ای یک‌بار و براش‌های پودری هر دو هفته یک‌بار بهتر است با شوینده ملایم شسته شوند.',
      },
    ],
  },
  {
    id: 'setareh-matte-foundation',
    title: 'کرم‌پودر مات طبیعی با پوشش یکنواخت ۳۰ میل (نمونه)',
    subtitleModel: 'تناژ N10 تا W30 · بافت سبک',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: foundationSvg,
    gallery: [foundationSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کرم‌پودر با پوشش‌دهی متوسط تا بالا و نمای طبیعی روی پوست، مناسب استفاده طولانی‌مدت بدون اکسید شدن.',
    fullDescription:
      'این کرم‌پودر نمونه با سه تناژ رنگ کاربردی از بژ روشن تا گندمی گرم تعریف شده تا نحوه انتخاب رنگ بر اساس ته‌رنگ پوست در صفحه کالا قابل بررسی باشد.',
    variants: [
      {
        id: 'found-n10',
        label: 'بژ روشن خنثی N10 · ۳۰ میلی‌لیتر',
        colorName: 'بژ روشن (N10)',
        colorHex: '#e6c3a8',
        optionGroupLabel: 'حجم و پوشش',
        optionValue: '۳۰ میلی‌لیتر · پوشش مدیوم',
        price: 620000,
        originalPrice: 710000,
        stock: 10,
        image: foundationSvg,
      },
      {
        id: 'found-n20',
        label: 'بژ طبیعی N20 · ۳۰ میلی‌لیتر',
        colorName: 'بژ طبیعی (N20)',
        colorHex: '#d7a785',
        optionGroupLabel: 'حجم و پوشش',
        optionValue: '۳۰ میلی‌لیتر · پوشش مدیوم',
        price: 620000,
        stock: 13,
        image: foundationSvg,
      },
      {
        id: 'found-w30',
        label: 'گندمی گرم W30 · ۳۰ میلی‌لیتر',
        colorName: 'گندمی گرم (W30)',
        colorHex: '#b9825d',
        optionGroupLabel: 'حجم و پوشش',
        optionValue: '۳۰ میلی‌لیتر · پوشش مدیوم',
        price: 620000,
        stock: 6,
        image: foundationSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کرم‌پودر مایع پمپی (نمونه)' },
      { label: 'حجم', value: '۳۰ میلی‌لیتر' },
      { label: 'جلوه نهایی', value: 'مات طبیعی (Natural Matte)' },
      { label: 'روش پخش پیشنهادی', value: 'با اسفنج نم‌دار برای کاور ملایم یا براش متراکم برای کاور بیشتر' },
    ],
    faqs: [
      {
        question: 'چطور رنگ مناسب کرم‌پودر را انتخاب کنیم؟',
        answer: 'بهترین ناحیه برای تطبیق رنگ، مرز فک و گردن در نور طبیعی است تا اختلاف رنگی بین صورت و گردن ایجاد نشود.',
      },
    ],
  },
  {
    id: 'setareh-eyeshadow-palette',
    title: 'پالت سایه چشم ۹ رنگ نود و رزگلد (نمونه)',
    subtitleModel: 'ترکیب مات و شاین · ۹ رنگ کاربردی',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: eyeshadowPaletteSvg,
    gallery: [eyeshadowPaletteSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'پالت سایه ۹ تایی شامل رنگ‌های پایه مات، انتقالی گرم و شاین‌های ظریف برای آرایش روزانه و شب.',
    fullDescription:
      'پالت سایه چشم ۹ رنگ نمونه با ترکیب رنگ‌های کاربردی نود، رزگلد و برنز طراحی شده است تا با یک پالت جمع‌وجور بتوان هم آرایش ملایم روزانه و هم اسموکی گرم مجلسی اجرا کرد.',
    variants: [
      {
        id: 'pal-rose-nude',
        label: 'پالت رز نود (۰۱)',
        colorName: 'رز نود و شامپاینی',
        colorHex: '#c98a7b',
        optionGroupLabel: 'تنوع رنگ‌بندی',
        optionValue: '۹ رنگ مات و شاین · ۱۰.۸ گرم',
        price: 580000,
        originalPrice: 660000,
        stock: 8,
        image: eyeshadowPaletteSvg,
      },
      {
        id: 'pal-warm-bronze',
        label: 'پالت برنز گرم (۰۲)',
        colorName: 'برنز و قهوه‌ای گرم',
        colorHex: '#9c6644',
        optionGroupLabel: 'تنوع رنگ‌بندی',
        optionValue: '۹ رنگ مات و شاین · ۱۰.۸ گرم',
        price: 580000,
        stock: 5,
        image: eyeshadowPaletteSvg,
      },
    ],
    specs: [
      { label: 'تعداد رنگ', value: '۹ رنگ (۶ رنگ مات + ۳ رنگ شاین مخملی)' },
      { label: 'وزن کل', value: '۱۰.۸ گرم' },
      { label: 'میزان ریزش', value: 'کم، با پیگمنت‌پذیری یکنواخت' },
    ],
    faqs: [
      {
        question: 'آیا برای ماندگاری سایه روی پلک چرب نیاز به پرایمر است؟',
        answer: 'استفاده از پرایمر چشم یا مقدار بسیار کمی کانسیلر فیکس‌شده با پودر، از جمع شدن سایه در خط پلک جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'setareh-lash-mascara',
    title: 'ریمل حجم‌دهنده و بلندکننده مژه مدل Deep Lash (نمونه)',
    subtitleModel: 'برس مویی تفکیک‌کننده · مشکی یکدست',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: mascaraSvg,
    gallery: [mascaraSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'ریمل مشکی غلیظ با برس مخروطی برای حجم‌دهی و جدا کردن مژه‌ها بدون ایجاد چسبندگی یا ریزش زیر چشم.',
    fullDescription:
      'ریمل نمونه Deep Lash به‌گونه‌ای طراحی شده است که با یک یا دو لایه حرکت زیگزاگی از بن مژه، حجم و بلندی متعادلی ایجاد کند و با پاک‌کننده‌های ملایم به‌آسانی پاک شود.',
    variants: [
      {
        id: 'mascara-black-10ml',
        label: 'مشکی کلاسیک · ۱۰ میلی‌لیتر',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#18181b',
        optionGroupLabel: 'حجم و رنگ',
        optionValue: '۱۰ میلی‌لیتر · مشکی',
        price: 360000,
        originalPrice: 410000,
        stock: 20,
        image: mascaraSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ریمل حجم‌دهنده و حالت‌دهنده مژه (نمونه)' },
      { label: 'رنگ', value: 'مشکی یکدست' },
      { label: 'حجم', value: '۱۰ میلی‌لیتر' },
      { label: 'نوع برس', value: 'برس مویی مخروطی برای تفکیک مژه‌های گوشه چشم' },
    ],
    faqs: [
      {
        question: 'آیا برای چشم‌های حساس مناسب است؟',
        answer: 'در طراحی نمونه بدون عطر تند و با شست‌وشوی آسان تعریف شده است؛ با این حال در صورت حساسیت، تست جزئی توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'setareh-keratin-hair-mask',
    title: 'ماسک موی بازسازی‌کننده کراتین و پروتئین ۳۰۰ میل (نمونه)',
    subtitleModel: 'مناسب موهای خشک و رنگ‌شده · داخل حمام',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: hairMaskSvg,
    gallery: [hairMaskSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ماسک تغذیه‌کننده داخل حمام برای نرم شدن ساقه مو، کاهش گره‌خوردگی و بازگرداندن لطافت بعد از رنگ و دکلره.',
    fullDescription:
      'ماسک موی ۳۰۰ میلی‌لیتری نمونه با بافت غلیظ و کرمی برای استفاده یک تا دو بار در هفته روی ساقه موی تمیز و مرطوب داخل حمام مناسب است.',
    variants: [
      {
        id: 'hairmask-300ml',
        label: 'کاسه‌ای ۳۰۰ میلی‌لیتر',
        colorName: 'بافت کرمی سفید',
        colorHex: '#e5dfd3',
        optionGroupLabel: 'حجم',
        optionValue: '۳۰۰ میلی‌لیتر · داخل حمام',
        price: 470000,
        stock: 15,
        image: hairMaskSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ماسک موی آبکشی داخل حمام (نمونه)' },
      { label: 'حجم', value: '۳۰۰ میلی‌لیتر' },
      { label: 'مناسب برای', value: 'موهای آسیب‌دیده، رنگ‌شده، فر و خشک' },
      { label: 'مدت مکث', value: '۵ تا ۱۰ دقیقه روی ساقه مو پیش از آبکشی' },
    ],
    faqs: [
      {
        question: 'ماسک مو باید به ریشه مو هم زده شود؟',
        answer: 'خیر، بهتر است از میانه ساقه تا نوک موها استفاده شود تا ریشه مو سنگین نشود.',
      },
    ],
  },
  {
    id: 'setareh-micellar-cleanser',
    title: 'میسلار واتر و پاک‌کننده ملایم آرایش پوست حساس (نمونه)',
    subtitleModel: 'پاک‌کننده صورت و چشم · بدون نیاز به سایش',
    brandName: 'ستاره شهر (نمونه)',
    categoryId: 'hygiene',
    categoryLabel: 'بهداشت و مراقبت فردی',
    image: micellarCleanserSvg,
    gallery: [micellarCleanserSvg],
    hasVariants: true,
    shortDescription:
      'محلول پاک‌کننده ملایم برای زدودن آرایش روزانه، کرم ضدآفتاب و آلودگی‌های سطح پوست بدون خشکی.',
    fullDescription:
      'میسلار واتر نمونه در دو حجم ۲۰۰ و ۴۰۰ میلی‌لیتری برای مرحله نخست روتین پاک‌سازی شبانه طراحی شده است تا بدون ایجاد کشیدگی یا سوزش در ناحیه چشم، آرایش را پاک کند.',
    variants: [
      {
        id: 'micellar-200ml',
        label: 'حجم ۲۰۰ میلی‌لیتر · روزانه',
        colorName: 'محلول شفاف ملایم',
        colorHex: '#bae6fd',
        optionGroupLabel: 'حجم بطری',
        optionValue: '۲۰۰ میلی‌لیتر · پوست حساس',
        price: 295000,
        originalPrice: 340000,
        stock: 22,
        image: micellarCleanserSvg,
      },
      {
        id: 'micellar-400ml',
        label: 'حجم ۴۰۰ میلی‌لیتر · اقتصادی',
        colorName: 'محلول شفاف ملایم',
        colorHex: '#7dd3fc',
        optionGroupLabel: 'حجم بطری',
        optionValue: '۴۰۰ میلی‌لیتر · پوست حساس',
        price: 440000,
        stock: 11,
        image: micellarCleanserSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'میسلار واتر پاک‌کننده آرایش صورت و چشم (نمونه)' },
      { label: 'حجم', value: '۲۰۰ یا ۴۰۰ میلی‌لیتر' },
      { label: 'نوع پوست', value: 'مناسب انواع پوست به‌ویژه پوست‌های حساس' },
      { label: 'روش مصرف', value: 'آغشته‌کردن پد پنبه‌ای و پاک‌کردن ملایم پوست، سپس شست‌وشو با فوم یا ژل شوینده' },
    ],
    faqs: [
      {
        question: 'آیا بعد از میسلار واتر بهتر است صورت را بشوییم؟',
        answer: 'بله، در روتین پاک‌سازی دو مرحله‌ای توصیه می‌شود پس از میسلار واتر، پوست را با شوینده ملایم و آب بشویید.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
