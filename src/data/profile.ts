import type { L } from '../i18n/LanguageContext'

/** Source of truth: Gökdeniz_Duru_CV_version3.pdf */
export const profile = {
  name: 'Gökdeniz Duru',
  email: 'gokdenizduruu@gmail.com',
  linkedin: { url: 'https://linkedin.com/in/gokdenizduru', handle: 'in/gokdenizduru' },
  github: { url: 'https://github.com/gkdnizduru', handle: 'gkdnizduru' },
  medium: { url: 'https://medium.com/@gokdenizduruu', handle: '@gokdenizduruu' },
  location: { en: 'Ordu, Türkiye', tr: 'Ordu, Türkiye' } as L,
  cv: '/cv/Gokdeniz_Duru_CV.pdf',
  portrait: '/img/portrait.webp',
  languages: [
    { name: { en: 'Turkish', tr: 'Türkçe' } as L, level: { en: 'Native', tr: 'Ana dil' } as L },
    { name: { en: 'English', tr: 'İngilizce' } as L, level: { en: 'B1', tr: 'B1' } as L },
  ],
}

export type Pillar = { id: string; tag: L; title: L; points: L[] }

export const pillars: Pillar[] = [
  {
    id: 'perceive',
    tag: { en: 'Perceive', tr: 'Algıla' },
    title: { en: 'Make cameras understand what they see.', tr: 'Kameraların gördüğünü anlamasını sağla.' },
    points: [
      { en: 'Face detection & recognition', tr: 'Yüz tespiti & tanıma' },
      { en: 'Real-time YOLO on edge devices', tr: 'Uç cihazda gerçek zamanlı YOLO' },
    ],
  },
  {
    id: 'learn',
    tag: { en: 'Learn', tr: 'Öğren' },
    title: { en: 'Turn raw data into models that predict.', tr: 'Ham veriyi tahmin eden modellere dönüştür.' },
    points: [
      { en: 'Preprocessing & analysis in Python', tr: 'Python ile ön işleme & analiz' },
      { en: 'Evaluation with multiple metrics', tr: 'Farklı metriklerle değerlendirme' },
    ],
  },
  {
    id: 'build',
    tag: { en: 'Build', tr: 'İnşa et' },
    title: { en: 'Ship the whole system, not just the model.', tr: 'Sadece modeli değil, tüm sistemi teslim et.' },
    points: [
      { en: 'Flask, Laravel & PostgreSQL backends', tr: 'Flask, Laravel & PostgreSQL backend' },
      { en: 'Flutter, React & PyQt5 interfaces', tr: 'Flutter, React & PyQt5 arayüzleri' },
    ],
  },
  {
    id: 'lead',
    tag: { en: 'Lead', tr: 'Yönet' },
    title: { en: 'Bring people along — and help them grow.', tr: 'İnsanları yanına al — ve büyümelerine yardım et.' },
    points: [
      { en: 'TEKNOFEST team captain', tr: 'TEKNOFEST takım kaptanı' },
      { en: 'Mentor at T3 Foundation & GSB', tr: 'T3 Vakfı & GSB’de mentör' },
    ],
  },
]

export const about = {
  lead: {
    en: 'I graduated in Computer Engineering from Hitit University and spend my time where AI meets the physical world — cameras, vehicles, classrooms.',
    tr: 'Hitit Üniversitesi Bilgisayar Mühendisliği’nden mezun oldum; zamanımı yapay zekânın fiziksel dünyayla buluştuğu yerde geçiriyorum — kameralar, araçlar, sınıflar.',
  } as L,
  paragraphs: [
    {
      en: 'Internships at the General Directorate of Forestry and Peak Control Defense Technologies put me to work on machine learning, deep learning, image processing and object detection. My TÜBİTAK 2209-A graduation project became a full face recognition attendance system, which I presented at an international congress in Azerbaijan.',
      tr: 'Orman Genel Müdürlüğü ve Peak Control Defense Technologies stajlarım beni makine öğrenmesi, derin öğrenme, görüntü işleme ve nesne tespiti üzerinde çalıştırdı. TÜBİTAK 2209-A destekli bitirme projem uçtan uca bir yüz tanıma ile yoklama sistemine dönüştü ve onu Azerbaycan’daki uluslararası bir kongrede sundum.',
    },
    {
      en: 'Working in Hitit University’s IT department taught me how real infrastructure behaves — networks, systems, and the users who depend on them. Roles at the Project Coordination Office and the Turkish Grain Board added the administrative and data side of how organisations run.',
      tr: 'Hitit Üniversitesi Bilgi İşlem Dairesi’ndeki görevim, gerçek altyapının nasıl davrandığını öğretti — ağlar, sistemler ve onlara bağlı kullanıcılar. Proje Koordinasyon Ofisi ve Toprak Mahsulleri Ofisi’ndeki görevlerim ise kurumların idari ve veri tarafını ekledi.',
    },
  ] as L[],
  facts: [
    { k: { en: 'Degree', tr: 'Derece' }, v: { en: 'B.Sc. Computer Engineering, Hitit University', tr: 'Bilgisayar Mühendisliği lisans, Hitit Üniversitesi' } },
    { k: { en: 'Now studying', tr: 'Şu an' }, v: { en: 'Data Visualization & Information Design, Anadolu University', tr: 'Veri Görselleştirme ve Bilgi Tasarımı, Anadolu Üniversitesi' } },
    { k: { en: 'Direction', tr: 'Yön' }, v: { en: 'Computer vision, ML and autonomous systems', tr: 'Bilgisayarlı görü, makine öğrenmesi ve otonom sistemler' } },
    { k: { en: 'Beyond code', tr: 'Kodun ötesi' }, v: { en: 'Instructor & mentor at T3 Foundation and GSB Vision Camp', tr: 'T3 Vakfı ve GSB Vizyon Kampı’nda eğitmen & mentör' } },
  ] as { k: L; v: L }[],
  approach: [
    {
      en: 'Start from the real constraint — a classroom camera, a Jetson Nano’s memory, a user at the help desk.',
      tr: 'Gerçek kısıttan başla — bir sınıf kamerası, bir Jetson Nano’nun belleği, yardım masasındaki bir kullanıcı.',
    },
    {
      en: 'Build end to end: model, service, database and the interface people actually touch.',
      tr: 'Uçtan uca inşa et: model, servis, veritabanı ve insanların gerçekten dokunduğu arayüz.',
    },
    {
      en: 'Measure honestly — different metrics, not one flattering number.',
      tr: 'Dürüstçe ölç — tek bir parlak sayı değil, farklı metrikler.',
    },
    {
      en: 'Document and share, so the team — and the next team — can move faster.',
      tr: 'Belgele ve paylaş; böylece takım — ve sonraki takım — daha hızlı ilerler.',
    },
  ] as L[],
}
