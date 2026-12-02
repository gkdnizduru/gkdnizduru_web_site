import type { L } from '../i18n/LanguageContext'

export type CertCategory = 'research' | 'ai' | 'data' | 'programming' | 'networks' | 'leadership'

export const certCategories: { id: CertCategory | 'all'; label: L }[] = [
  { id: 'all', label: { en: 'All', tr: 'Tümü' } },
  { id: 'ai', label: { en: 'AI & GenAI', tr: 'Yapay zekâ & GenAI' } },
  { id: 'data', label: { en: 'Data & ML', tr: 'Veri & ML' } },
  { id: 'programming', label: { en: 'Programming', tr: 'Programlama' } },
  { id: 'research', label: { en: 'Research', tr: 'Araştırma' } },
  { id: 'networks', label: { en: 'Networks', tr: 'Ağlar' } },
  { id: 'leadership', label: { en: 'Leadership', tr: 'Liderlik' } },
]

export type Certificate = {
  id: string
  title: L
  issuer: L
  /** human readable date, as printed on the document */
  date: L
  /** ISO for sorting */
  sort: string
  category: CertCategory
  note?: L
  image: string
  thumb: string
  /** original document, if a PDF exists */
  pdf?: string
  /** orientation of the preview image */
  portrait?: boolean
}

const c = (slug: string) => ({
  image: `/certificates/${slug}.webp`,
  thumb: `/certificates/${slug}-thumb.webp`,
  pdf: `/certificates/${slug}.pdf`,
})

/** Source of truth: every file in sertifikalar/, read and rendered. */
export const certificates: Certificate[] = [
  {
    id: 'sirvansahlar',
    title: { en: 'Paper Presentation — “AI-Powered Face Recognition Attendance System”', tr: 'Bildiri Sunumu — “Yapay Zekâ Destekli Yüz Tanıma ile Otomatik Yoklama Sistemi”' },
    issuer: { en: '4th International Şirvanşahlar Scientific Research & Innovation Congress', tr: '4. Uluslararası Şirvanşahlar Bilimsel Araştırma ve İnovasyon Kongresi' },
    date: { en: '16–17 May 2026 · Azerbaijan', tr: '16–17 Mayıs 2026 · Azerbaycan' },
    sort: '2026-05-17',
    category: 'research',
    note: { en: 'Oral and technical presentation.', tr: 'Sözlü ve teknik sunum.' },
    portrait: true,
    ...c('sirvansahlar-congress'),
  },
  {
    id: 'huawei-dsml',
    title: { en: 'Data Science & Machine Learning Bootcamp', tr: 'Veri Bilimi & Makine Öğrenmesi Bootcamp' },
    issuer: { en: 'Huawei × Türkiye Yapay Zeka Akademisi', tr: 'Huawei × Türkiye Yapay Zeka Akademisi' },
    date: { en: '2026', tr: '2026' },
    sort: '2026-06-01',
    category: 'data',
    note: { en: 'Completed coursework and requirements.', tr: 'Ders çalışmaları ve gereklilikler tamamlandı.' },
    ...c('huawei'),
  },
  {
    id: 'huawei-networks',
    title: { en: 'Selected — Computer Networks Bootcamp', tr: 'Seçildi — Bilgisayar Ağları Bootcamp' },
    issuer: { en: 'Huawei ICT Academy', tr: 'Huawei ICT Academy' },
    date: { en: 'Date not stated', tr: 'Tarih belirtilmemiş' },
    sort: '2026-01-01',
    category: 'networks',
    note: { en: 'Congratulation card for being selected into the bootcamp.', tr: 'Bootcamp’e seçilme tebrik kartı.' },
    image: '/certificates/huawei-networks.webp',
    thumb: '/certificates/huawei-networks-thumb.webp',
    portrait: true,
  },
  {
    id: 'ibm-bootcamp',
    title: { en: 'IBM AI Agents Bootcamp', tr: 'IBM AI Agents Bootcamp' },
    issuer: { en: 'IBM SkillsBuild', tr: 'IBM SkillsBuild' },
    date: { en: '13 Sep 2026', tr: '13 Eylül 2026' },
    sort: '2026-09-13',
    category: 'ai',
    ...c('ibm-ai-agents-bootcamp'),
  },
  {
    id: 'ibm-agents',
    title: { en: 'Unleashing the Power of AI Agents', tr: 'Unleashing the Power of AI Agents' },
    issuer: { en: 'IBM SkillsBuild', tr: 'IBM SkillsBuild' },
    date: { en: '13 Sep 2026 · 1 h 30 min', tr: '13 Eylül 2026 · 1 sa 30 dk' },
    sort: '2026-09-13',
    category: 'ai',
    note: { en: 'Digital badge earned.', tr: 'Dijital rozet kazanıldı.' },
    ...c('ibm-ai-agents'),
  },
  {
    id: 'ibm-exploring',
    title: { en: 'Exploring Artificial Intelligence', tr: 'Exploring Artificial Intelligence' },
    issuer: { en: 'IBM SkillsBuild', tr: 'IBM SkillsBuild' },
    date: { en: '13 Sep 2026 · 1 h 30 min', tr: '13 Eylül 2026 · 1 sa 30 dk' },
    sort: '2026-09-13',
    category: 'ai',
    ...c('ibm-exploring-ai'),
  },
  {
    id: 'ibm-interacting',
    title: { en: 'Interacting with AI', tr: 'Interacting with AI' },
    issuer: { en: 'IBM SkillsBuild', tr: 'IBM SkillsBuild' },
    date: { en: '13 Sep 2026 · 2 h 15 min', tr: '13 Eylül 2026 · 2 sa 15 dk' },
    sort: '2026-09-13',
    category: 'ai',
    ...c('ibm-interacting-ai'),
  },
  {
    id: 'ibm-genai',
    title: { en: 'Foundations in Generative AI', tr: 'Foundations in Generative AI' },
    issuer: { en: 'IBM SkillsBuild', tr: 'IBM SkillsBuild' },
    date: { en: '9 Sep 2026 · 1 h', tr: '9 Eylül 2026 · 1 sa' },
    sort: '2026-09-09',
    category: 'ai',
    note: { en: 'Digital badge earned.', tr: 'Dijital rozet kazanıldı.' },
    ...c('ibm-genai-foundations'),
  },
  {
    id: 'roketsan-agent',
    title: { en: 'Build Your Own AI Agent: A Smart Assistant That Understands Documents', tr: 'Kendi Yapay Zekâ Ajanını Geliştir: Dokümanları Anlayan Akıllı Asistan' },
    issuer: { en: 'Roketsan — LEVEL UP AI Hackathon, AI Workshop', tr: 'Roketsan — LEVEL UP AI Yapay Zekâ Hackathonu, AI Workshop' },
    date: { en: '19 Aug 2026', tr: '19 Ağustos 2026' },
    sort: '2026-08-19',
    category: 'ai',
    ...c('roketsan-1'),
  },
  {
    id: 'roketsan-yolo',
    title: { en: 'From Image to Decision: Smart Object Detection & Tracking with YOLO', tr: 'Görüntüden Karara: YOLO ile Akıllı Nesne Tespit ve Takip Sistemi' },
    issuer: { en: 'Roketsan — LEVEL UP AI Hackathon, AI Workshop', tr: 'Roketsan — LEVEL UP AI Yapay Zekâ Hackathonu, AI Workshop' },
    date: { en: '20 Aug 2026', tr: '20 Ağustos 2026' },
    sort: '2026-08-20',
    category: 'ai',
    ...c('roketsan-2'),
  },
  {
    id: 'roketsan-sensor',
    title: { en: 'From Sensor to Position: Sensor Fusion & Autonomous Systems with Python', tr: 'Sensörden Konuma: Python ile Akıllı Sensör Füzyonu ve Otonom Sistemler' },
    issuer: { en: 'Roketsan — LEVEL UP AI Hackathon, AI Workshop', tr: 'Roketsan — LEVEL UP AI Yapay Zekâ Hackathonu, AI Workshop' },
    date: { en: '21 Aug 2026', tr: '21 Ağustos 2026' },
    sort: '2026-08-21',
    category: 'ai',
    ...c('roketsan-3'),
  },
  {
    id: 'akbank',
    title: { en: 'Akbank Introduction to AI & Generative AI Training', tr: 'Akbank Yapay Zekâ ve Generative AI Giriş Eğitimi' },
    issuer: { en: 'Akbank · Global AI Hub · 10million.AI', tr: 'Akbank · Global AI Hub · 10million.AI' },
    date: { en: 'August 2026', tr: 'Ağustos 2026' },
    sort: '2026-08-15',
    category: 'ai',
    note: { en: 'Self-paced learning plus live webinars.', tr: 'Kendi hızında öğrenme ve canlı web seminerleri.' },
    ...c('akbank-genai'),
  },
  {
    id: 'first-step-ai',
    title: { en: 'First Step into AI (Yapay Zekaya İlk Adım)', tr: 'Yapay Zekaya İlk Adım' },
    issuer: { en: 'Global AI Hub · 10million.AI', tr: 'Global AI Hub · 10million.AI' },
    date: { en: '7 Aug 2026', tr: '7 Ağustos 2026' },
    sort: '2026-08-07',
    category: 'ai',
    ...c('yapay-zekaya-ilk-adim'),
  },
  {
    id: 'turkcell-prompt',
    title: { en: 'Prompt Engineering', tr: 'Prompt Mühendisliği' },
    issuer: { en: 'Turkcell Academy — Geleceği Yazanlar', tr: 'Turkcell Akademi — Geleceği Yazanlar' },
    date: { en: '21 Nov 2026', tr: '21 Kasım 2026' },
    sort: '2026-11-21',
    category: 'ai',
    note: { en: 'Certificate of achievement — exam passed.', tr: 'Başarı belgesi — sınav başarıyla tamamlandı.' },
    ...c('turkcell-prompt'),
  },
  {
    id: 'turkcell-py101',
    title: { en: 'Python Programming 101', tr: 'Python Programlama 101' },
    issuer: { en: 'Turkcell Academy — Geleceği Yazanlar', tr: 'Turkcell Akademi — Geleceği Yazanlar' },
    date: { en: '21 Nov 2026', tr: '21 Kasım 2026' },
    sort: '2026-11-21',
    category: 'programming',
    note: { en: 'Certificate of achievement — exam passed.', tr: 'Başarı belgesi — sınav başarıyla tamamlandı.' },
    ...c('turkcell-python-101'),
  },
  {
    id: 'turkcell-py201',
    title: { en: 'Python Programming 201', tr: 'Python Programlama 201' },
    issuer: { en: 'Turkcell Academy — Geleceği Yazanlar', tr: 'Turkcell Akademi — Geleceği Yazanlar' },
    date: { en: '21 Nov 2026', tr: '21 Kasım 2026' },
    sort: '2026-11-21',
    category: 'programming',
    note: { en: 'Certificate of achievement — exam passed.', tr: 'Başarı belgesi — sınav başarıyla tamamlandı.' },
    ...c('turkcell-python-201'),
  },
  {
    id: 'vizyon-peer',
    title: { en: 'Vision Camp — Peer Guidance Training', tr: 'Vizyon Kampı — Akran Rehberliği Eğitimi' },
    issuer: { en: 'Ministry of Youth and Sports', tr: 'Gençlik ve Spor Bakanlığı' },
    date: { en: '8–12 Feb 2026', tr: '8–12 Şubat 2026' },
    sort: '2026-02-12',
    category: 'leadership',
    note: {
      en: 'Peer communication, psychological resilience, psychological first aid, mediation and mentorship sessions.',
      tr: 'Akran iletişimi, psikolojik sağlamlık, psikolojik ilk yardım, arabuluculuk ve mentörlüğe dair oturumlar.',
    },
    ...c('vizyon-bursa'),
  },
  {
    id: 'vizyon-18',
    title: { en: 'Vision Camp — 18th Term', tr: 'Vizyon Kampı — 18. Dönem' },
    issuer: { en: 'Ministry of Youth and Sports', tr: 'Gençlik ve Spor Bakanlığı' },
    date: { en: '14–19 Dec 2025', tr: '14–19 Aralık 2025' },
    sort: '2025-12-19',
    category: 'leadership',
    note: {
      en: 'Inspiration & entrepreneurship, cyber security, creative drama, psychological first aid, science-based research, resilience and innovation workshops.',
      tr: 'İlham ve girişim, siber güvenlik, yaratıcı drama, psikolojik ilk yardım, bilimsel temelli araştırma, psikolojik sağlamlık ve inovasyon eğitimleri.',
    },
    ...c('vizyon-ankara'),
  },
]

export const badges = [
  { src: '/certificates/ibm-badge-genai.webp', alt: { en: 'IBM SkillsBuild badge: Foundations in Generative AI', tr: 'IBM SkillsBuild rozeti: Foundations in Generative AI' } as L },
  { src: '/certificates/ibm-badge-agents.webp', alt: { en: 'IBM SkillsBuild badge: Unleashing the Power of AI Agents', tr: 'IBM SkillsBuild rozeti: Unleashing the Power of AI Agents' } as L },
]

export type Education = { id: string; school: L; program: L; period: L; place: L; current?: boolean }

export const education: Education[] = [
  {
    id: 'anadolu',
    school: { en: 'Anadolu University', tr: 'Anadolu Üniversitesi' },
    program: { en: 'Data Visualization & Information Design', tr: 'Veri Görselleştirme ve Bilgi Tasarımı' },
    period: { en: 'Sep 2026 – Present', tr: 'Eyl 2026 – Günümüz' },
    place: { en: 'Eskişehir', tr: 'Eskişehir' },
    current: true,
  },
  {
    id: 'hitit',
    school: { en: 'Hitit University', tr: 'Hitit Üniversitesi' },
    program: { en: 'B.Sc. Computer Engineering', tr: 'Bilgisayar Mühendisliği (Lisans)' },
    period: { en: 'Sep 2022 – Jun 2026', tr: 'Eyl 2022 – Haz 2026' },
    place: { en: 'Çorum', tr: 'Çorum' },
  },
  {
    id: 'aybasti',
    school: { en: 'Ordu Aybastı Science High School', tr: 'Ordu Aybastı Fen Lisesi' },
    program: { en: 'High school', tr: 'Lise' },
    period: { en: 'Sep 2017 – Jun 2021', tr: 'Eyl 2017 – Haz 2021' },
    place: { en: 'Ordu', tr: 'Ordu' },
  },
]
