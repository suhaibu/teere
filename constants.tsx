
import { Book } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'مسالك الجنان',
    author: 'الشيخ أحمد بمبا',
    category: 'التصوف',
    summary: 'من أمهات الكتب في التربية الروحية والسلوك.',
    content: 'المحتوى الكامل لمسالك الجنان يتحدث عن مراتب اليقين والصدق مع الله...',
    tags: ['سلوك', 'تربية', 'تصوف'],
    coverUrl: 'https://picsum.photos/seed/masalik/400/600',
    dateAdded: '2024-01-15'
  },
  {
    id: '2',
    title: 'جواهر الفوائد',
    author: 'الشيخ أحمد بمبا',
    category: 'الفقه',
    summary: 'شرح ميسر لأحكام العبادات والمعاملات.',
    content: 'يتناول هذا الكتاب تفصيل الأحكام الشرعية بأسلوب شعري رائع...',
    tags: ['فقه', 'عبادات'],
    coverUrl: 'https://picsum.photos/seed/jawahir/400/600',
    dateAdded: '2024-02-10'
  },
  {
    id: '3',
    title: 'قصائد من الوجبة الغربية',
    author: 'الشيخ أحمد بمبا',
    category: 'الأدب والشعر',
    summary: 'مجموعة من القصائد التي كُتبت في ظروف خاصة.',
    content: 'الشوق للرسول الكريم صلى الله عليه وسلم هو المحور الأساسي لهذه القصائد...',
    tags: ['شعر', 'مديح'],
    coverUrl: 'https://picsum.photos/seed/qasaid/400/600',
    dateAdded: '2024-03-05'
  }
];

export const UI_LABELS = {
  appName: "منارة المريدية",
  tagline: "المرجع الشامل للتراث والبحث العلمي",
  dashboard: "لوحة التحكم",
  library: "المكتبة الرقمية",
  research: "البحث الذكي",
  projects: "المشاريع البحثية",
  notebook: "المذكرة العلمية",
  aiAssistant: "المساعد البحثي",
  settings: "الإعدادات",
  logout: "تسجيل الخروج",
  upload: "رفع مراجع",
  generateBook: "توليد كتاب",
  searchPlaceholder: "ابحث في التراث المريدي...",
  noResults: "لم يتم العثور على نتائج",
  saveProject: "حفظ المشروع",
  exportPdf: "تصدير PDF"
};
