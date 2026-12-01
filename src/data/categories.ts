export type CategoryId =
  | 'all'
  | 'makeup'
  | 'skincare'
  | 'haircare'
  | 'tools'
  | 'hygiene';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام محصولات نمونه آرایشی، بهداشتی و مراقبتی در فروشگاه ستاره شهر',
  },
  {
    id: 'makeup',
    title: 'آرایش صورت و لب',
    shortTitle: 'آرایش',
    description: 'رژ لب مخملی، کرم‌پودر، پالت سایه و ریمل‌های روزمره و مجلسی',
  },
  {
    id: 'skincare',
    title: 'مراقبت از پوست',
    shortTitle: 'پوست',
    description: 'سرم‌های روشن‌کننده، کرم‌های آبرسان و محصولات روتین روزانه پوست',
  },
  {
    id: 'haircare',
    title: 'مراقبت از مو',
    shortTitle: 'مو',
    description: 'روغن‌های تغذیه‌کننده آرگان و ماسک‌های نرم‌کننده و ترمیمی مو',
  },
  {
    id: 'tools',
    title: 'براش و ابزار زیبایی',
    shortTitle: 'ابزار',
    description: 'ست براش‌های آرایشی نرم و ابزارهای کاربردی میکاپ',
  },
  {
    id: 'hygiene',
    title: 'بهداشت و مراقبت فردی',
    shortTitle: 'بهداشتی',
    description: 'میسلار واتر و پاک‌کننده‌های ملایم مناسب پوست حساس',
  },
];
