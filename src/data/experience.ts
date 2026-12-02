import type { L } from '../i18n/LanguageContext'

export type ExpCategory = 'engineering' | 'systems' | 'mentorship' | 'institutional'

export type Experience = {
  id: string
  role: L
  org: L
  location?: L
  /** YYYY-MM */
  start: string
  /** YYYY-MM, or null when ongoing */
  end: string | null
  category: ExpCategory
  points: L[]
  tags: string[]
}

export const expCategories: { id: ExpCategory | 'all'; label: L; color: string }[] = [
  { id: 'all', label: { en: 'All', tr: 'Tümü' }, color: '#9B5CFF' },
  { id: 'engineering', label: { en: 'AI & engineering', tr: 'Yapay zekâ & mühendislik' }, color: '#3D8BFF' },
  { id: 'systems', label: { en: 'Systems & network', tr: 'Sistem & ağ' }, color: '#9B5CFF' },
  { id: 'mentorship', label: { en: 'Mentorship', tr: 'Mentörlük' }, color: '#E64FC4' },
  { id: 'institutional', label: { en: 'Institutional', tr: 'Kurumsal' }, color: '#FF9A3D' },
]

/** Source of truth: CV "DENEYİMLER" section. Ordered newest first. */
export const experience: Experience[] = [
  {
    id: 'vizyon-mentor',
    role: { en: 'Camp Mentor', tr: 'Kamp Mentörü' },
    org: { en: 'Ministry of Youth and Sports — Vision Camp', tr: 'Gençlik ve Spor Bakanlığı — Vizyon Kampı' },
    start: '2026-02',
    end: null,
    category: 'mentorship',
    points: [
      { en: 'Mentor at the Ministry of Youth and Sports Vision Camp.', tr: 'Gençlik ve Spor Bakanlığı Vizyon Kampı’nda mentör olarak görev yaptım.' },
      {
        en: 'Guided participants through technical and personal development, strengthening teamwork, communication and problem-solving.',
        tr: 'Katılımcılara teknik ve kişisel gelişim süreçlerinde rehberlik ederek takım çalışması, iletişim ve problem çözme becerilerinin gelişimine katkı sağladım.',
      },
    ],
    tags: ['Mentorship', 'Leadership'],
  },
  {
    id: 't3',
    role: { en: 'Instructor & Mentor', tr: 'Eğitmen & Mentör' },
    org: { en: 'Türkiye Technology Team Foundation (T3 Foundation)', tr: 'Türkiye Teknoloji Takımı Vakfı (T3 Vakfı)' },
    start: '2026-01',
    end: null,
    category: 'mentorship',
    points: [
      { en: 'Instructor and mentor within the T3 Foundation.', tr: 'T3 Vakfı bünyesinde Eğitmen Mentör olarak görev almaktayım.' },
      {
        en: 'Guide participants in technology trainings and workshops; support knowledge transfer and project development.',
        tr: 'Teknoloji eğitimleri ve atölye çalışmalarında katılımcılara rehberlik etmekte, teknik bilgi aktarımı ve proje geliştirme süreçlerine destek sağlamaktayım.',
      },
    ],
    tags: ['Mentorship', 'Workshops'],
  },
  {
    id: 'tmo',
    role: { en: 'Data Entry Officer', tr: 'Veri Giriş Personeli' },
    org: { en: 'Turkish Grain Board (TMO)', tr: 'Toprak Mahsulleri Ofisi' },
    location: { en: 'Ordu', tr: 'Ordu' },
    start: '2026-09',
    end: '2026-11',
    category: 'institutional',
    points: [
      { en: 'Ran data entry and record-keeping with a focus on care and accuracy.', tr: 'Veri giriş ve kayıt işlemlerini dikkat ve doğruluk odaklı yürüttüm.' },
      { en: 'Checked and organised information and tracked record processes.', tr: 'Bilgilerin kontrolü, düzenlenmesi ve kayıt süreçlerinin takibine katkı sağladım.' },
      { en: 'Built habits of responsibility, order and attention to detail.', tr: 'İş süreçlerinde sorumluluk, düzen ve detay odaklı çalışma alışkanlığı kazandım.' },
    ],
    tags: ['Data management'],
  },
  {
    id: 'celikkubbe',
    role: { en: 'Team Captain & Software Developer', tr: 'Takım Kaptanı & Yazılım Geliştirici' },
    org: { en: 'TEKNOFEST 2026 Çelikkubbe Air Defense Systems Competition', tr: 'TEKNOFEST 2026 Çelikkubbe Hava Savunma Sistemleri Yarışması' },
    start: '2026-04',
    end: '2026-09',
    category: 'engineering',
    points: [
      { en: 'Team captain and software developer of the competition team.', tr: 'Yarışma takımında takım kaptanı ve yazılım geliştiricisi olarak görev aldım.' },
      {
        en: 'Took an active role in software development, team coordination and running the technical work.',
        tr: 'Projenin yazılım geliştirme süreçlerinde aktif rol alarak takım koordinasyonu ve teknik çalışmaların yürütülmesine katkı sağladım.',
      },
    ],
    tags: ['Team leadership', 'Software', 'Defense'],
  },
  {
    id: 'ika',
    role: { en: 'Software Developer', tr: 'Yazılım Geliştirici' },
    org: { en: 'TEKNOFEST — Unmanned Ground Vehicle (İKA)', tr: 'TEKNOFEST — İnsansız Kara Aracı (İKA)' },
    start: '2025-11',
    end: '2026-09',
    category: 'engineering',
    points: [
      { en: 'Developed image processing systems running on a Jetson Nano.', tr: 'Jetson Nano üzerinde çalışan görüntü işleme sistemleri geliştirdim.' },
      { en: 'Worked on real-time object detection and perception with OpenCV and YOLO.', tr: 'OpenCV ve YOLO kullanarak gerçek zamanlı nesne tespiti ve algılama çözümleri üzerinde çalıştım.' },
      { en: 'Contributed to AI-based algorithms for autonomous tasks.', tr: 'Otonom görevlere yönelik yapay zekâ tabanlı algoritmaların geliştirilmesine katkı sağladım.' },
    ],
    tags: ['Jetson Nano', 'YOLO', 'OpenCV', 'PyQt5'],
  },
  {
    id: 'bidb',
    role: { en: 'System & Network Support Specialist', tr: 'Sistem ve Ağ Destek Uzmanı' },
    org: { en: 'Hitit University — IT Department', tr: 'Hitit Üniversitesi — Bilgi İşlem Dairesi Başkanlığı' },
    start: '2025-11',
    end: '2026-06',
    category: 'systems',
    points: [
      { en: 'Supported system and network operations.', tr: 'Sistem ve ağ süreçlerinde teknik destek çalışmalarına katkı sağladım.' },
      { en: 'Diagnosed and resolved technical issues, including on-site field work.', tr: 'Teknik sorunların tespiti ve çözümüne yönelik çalışmalar yürüttüm; saha çalışmalarına katıldım.' },
      { en: 'Learned to understand user needs and respond with solutions.', tr: 'Kullanıcı ihtiyaçlarını anlama ve çözüm odaklı yaklaşım geliştirdim.' },
    ],
    tags: ['Networks', 'Systems', 'Support'],
  },
  {
    id: 'peak',
    role: { en: 'AI & Computer Vision Intern', tr: 'Yapay Zekâ & Bilgisayarlı Görü Stajyeri' },
    org: { en: 'Peak Control Defense Technologies', tr: 'Peak Control Defense Technologies' },
    location: { en: 'Ankara', tr: 'Ankara' },
    start: '2025-07',
    end: '2025-09',
    category: 'engineering',
    points: [
      { en: 'Performed data analysis and preprocessing in Python.', tr: 'Python kullanarak veri analizi ve veri ön işleme çalışmaları gerçekleştirdim.' },
      { en: 'Worked on deep learning, computer vision, image processing and object detection.', tr: 'Derin öğrenme, bilgisayarlı görü, görüntü işleme ve nesne tespiti teknikleri üzerine çalıştım.' },
      { en: 'Gained experience developing and evaluating AI models; studied ML applications in defense technology.', tr: 'Yapay zekâ modellerinin geliştirilmesi ve değerlendirilmesinde deneyim kazandım; savunma teknolojilerindeki makine öğrenmesi uygulamalarını inceledim.' },
    ],
    tags: ['Deep learning', 'Object detection', 'Python'],
  },
  {
    id: 'pko',
    role: { en: 'Part-time Staff', tr: 'Yarı Zamanlı Çalışan' },
    org: { en: 'Hitit University — Project Coordination Office', tr: 'Hitit Üniversitesi — Proje Koordinasyon Ofisi' },
    location: { en: 'Çorum', tr: 'Çorum' },
    start: '2024-09',
    end: '2025-06',
    category: 'institutional',
    points: [
      { en: 'Supported project tracking and coordination.', tr: 'Proje süreçlerinin takibi ve koordinasyon çalışmalarına destek oldum.' },
      { en: 'Helped keep administrative work and information flow organised.', tr: 'İdari işlerin düzenli yürütülmesine ve bilgi akışına katkı sağladım.' },
      { en: 'Tracked multiple tasks and responsibilities in a planned way.', tr: 'Farklı görev ve sorumlulukları planlı biçimde takip ettim.' },
    ],
    tags: ['Coordination'],
  },
  {
    id: 'ogm',
    role: { en: 'Intern', tr: 'Stajyer' },
    org: { en: 'General Directorate of Forestry (OGM)', tr: 'Orman Genel Müdürlüğü' },
    location: { en: 'Ankara', tr: 'Ankara' },
    start: '2024-07',
    end: '2024-08',
    category: 'engineering',
    points: [
      { en: 'Developed a machine learning model to predict forest fire risk in advance.', tr: 'Orman yangını riskini önceden tahmin etmeye yönelik makine öğrenmesi tabanlı bir tahmin modeli geliştirdim.' },
      { en: 'Preprocessed, analysed and modelled forest-fire-related data in Python.', tr: 'Orman yangınlarıyla ilişkili verilerin ön işlenmesi, analizi ve modelleme süreçlerinde Python kullandım.' },
      { en: 'Evaluated model performance with several metrics, on a real public-sector problem.', tr: 'Model performansını farklı metriklerle değerlendirdim; gerçek bir kamu kurumu problemi üzerinde çalıştım.' },
    ],
    tags: ['Machine learning', 'Python', 'Data analysis'],
  },
]
