import type { CategoryId } from './categories';

import heroCosmeticsImg from '../assets/images/hero_cosmetics_banner_1796137694865.jpg';
import vitaminCSerumImg from '../assets/images/product_vitamin_c_serum_1796137694205.jpg';
import hydratingCreamImg from '../assets/images/product_hydrating_cream_1796137695153.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796137695907.jpg';
import arganHairOilImg from '../assets/images/product_argan_hair_oil_1796137695637.jpg';
import makeupBrushesImg from '../assets/images/product_makeup_brushes_1796137696988.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-beauty-collection',
    eyebrow: 'فروشگاه آرایشی و مراقبتی ستاره شهر',
    title: 'زیبایی طبیعی، با انتخاب آگاهانه',
    subtitle: 'مجموعه نمونه لوازم آرایش، سرم‌های پوستی و براش‌های حرفه‌ای همراه با راهنمای انتخاب برای هر نوع پوست و تناژ',
    ctaLabel: 'مشاهده رژ لب مخملی',
    targetProductId: 'setareh-velvet-lipstick',
    image: heroCosmeticsImg,
    gradientBg: 'from-[#211030] via-[#34164d] to-[#5b1888]',
  },
  {
    id: 'slide-skincare-routine',
    eyebrow: 'روتین روزانه مراقبت از پوست',
    title: 'شفافیت و آبرسانی عمیق پوست',
    subtitle: 'سرم ویتامین C و کرم آبرسان هیالورونیک با بافت سبک، مناسب زیرساز آرایش و مراقبت صبح و شب',
    ctaLabel: 'محصولات مراقبت از پوست',
    targetCategory: 'skincare',
    image: vitaminCSerumImg,
    gradientBg: 'from-[#241335] via-[#3d1c59] to-[#4f246e]',
  },
  {
    id: 'slide-hair-elixir',
    eyebrow: 'تغذیه و لطافت ساقه مو',
    title: 'درخشش موها با روغن آرگان طلایی',
    subtitle: 'مراقبت سبک پیش از براشینگ و کاهش وز بدون ایجاد چربی و سنگینی روی تار مو',
    ctaLabel: 'مشاهده روغن آرگان',
    targetProductId: 'setareh-argan-elixir',
    image: arganHairOilImg,
    gradientBg: 'from-[#1e1229] via-[#37194f] to-[#5b1888]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-makeup',
    tag: 'آرایش صورت و لب',
    title: 'رژ لب، پالت و کرم‌پودر',
    subtitle: 'تنوع رنگ‌بندی و جلوه مات و ساتن',
    categoryId: 'makeup',
    image: velvetLipstickImg,
    surfaceGradient: 'from-[#281438] via-[#411a5e] to-[#5b1888]',
  },
  {
    id: 'quad-skincare',
    tag: 'مراقبت از پوست',
    title: 'سرم و کرم‌های آبرسان',
    subtitle: 'مناسب انواع پوست خشک تا مختلط',
    categoryId: 'skincare',
    image: hydratingCreamImg,
    surfaceGradient: 'from-[#1f132b] via-[#341a4a] to-[#4c1d6d]',
  },
  {
    id: 'quad-haircare',
    tag: 'مراقبت از مو',
    title: 'روغن آرگان و ماسک کراتین',
    subtitle: 'لطافت و درخشندگی ساقه مو',
    categoryId: 'haircare',
    image: arganHairOilImg,
    surfaceGradient: 'from-[#241432] via-[#3c1b56] to-[#5b1888]',
  },
  {
    id: 'quad-tools',
    tag: 'ابزارهای میکاپ',
    title: 'ست براش‌های حرفه‌ای',
    subtitle: 'الیاف نرم برای پخش یکنواخت',
    categoryId: 'tools',
    image: makeupBrushesImg,
    surfaceGradient: 'from-[#1d1426] via-[#311c45] to-[#47116b]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-lipstick', name: 'آرایش لب', subtitle: 'رژ لب مخملی، تینت و بالم' },
  { id: 'c-serum', name: 'سرم پوست', subtitle: 'ویتامین C، نیاسینامید و آبرسان' },
  { id: 'c-foundation', name: 'زیرساز میکاپ', subtitle: 'کرم‌پودر، پرایمر و کانسیلر' },
  { id: 'c-eye', name: 'آرایش چشم', subtitle: 'پالت سایه، ریمل و خط چشم' },
  { id: 'c-hair', name: 'مراقبت مو', subtitle: 'روغن آرگان، ماسک کراتین و سرم' },
  { id: 'c-cleanser', name: 'پاک‌سازی پوست', subtitle: 'میسلار واتر و شوینده ملایم' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-brushes', name: 'ابزار میکاپ', subtitle: 'ست براش صورت و چشم' },
  { id: 'c-hydrate', name: 'آبرسانی عمقی', subtitle: 'کرم و ژل‌کرم هیالورونیک' },
  { id: 'c-sunscreen', name: 'محافظت روزانه', subtitle: 'ضدآفتاب سبک و بی‌رنگ' },
  { id: 'c-tips', name: 'ترفندهای زیبایی', subtitle: 'آموزش مراحل روتین و میکاپ' },
  { id: 'c-lipcare', name: 'مراقبت لب', subtitle: 'اسکراب ملایم و آبرسان شب' },
  { id: 'c-mask', name: 'ماسک‌های خانگی', subtitle: 'تغذیه هفتگی پوست و مو' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-makeup',
    title: 'آرایش روزانه و حرفه‌ای صورت و لب',
    subtitle: 'انتخاب آسان کد رنگ رژ لب، کرم‌پودر و پالت سایه متناسب با پوست شما',
    categoryId: 'makeup',
    image: velvetLipstickImg,
  },
  {
    id: 'spot-skincare',
    title: 'مراقبت اصولی از پوست و آبرسانی',
    subtitle: 'سرم‌های روشن‌کننده، کرم‌های آبرسان و پاک‌کننده‌های ملایم',
    categoryId: 'skincare',
    image: hydratingCreamImg,
  },
];
