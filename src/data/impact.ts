import type { L } from '../i18n/LanguageContext'

export type ImpactItem = { title: L; org: L; period: L; text: L; certId?: string; expId?: string }
export type ImpactTab = { id: string; label: L; statement: L; items: ImpactItem[] }

/** Source of truth: CV, Vision Camp documents, congress certificate. */
export const impactTabs: ImpactTab[] = [
  {
    id: 'mentoring',
    label: { en: 'Mentoring', tr: 'Mentörlük' },
    statement: {
      en: 'Helping the next group of young technologists get further, faster.',
      tr: 'Bir sonraki genç teknoloji kuşağının daha ileriye, daha hızlı gitmesine yardım etmek.',
    },
    items: [
      {
        title: { en: 'Instructor & Mentor', tr: 'Eğitmen & Mentör' },
        org: { en: 'T3 Foundation', tr: 'T3 Vakfı' },
        period: { en: 'Jan 2026 – Present', tr: 'Oca 2026 – Günümüz' },
        text: {
          en: 'Guiding participants in technology trainings and workshops, supporting knowledge transfer and project development.',
          tr: 'Teknoloji eğitimleri ve atölyelerde katılımcılara rehberlik, teknik bilgi aktarımı ve proje geliştirme desteği.',
        },
        expId: 't3',
      },
      {
        title: { en: 'Camp Mentor', tr: 'Kamp Mentörü' },
        org: { en: 'Ministry of Youth and Sports — Vision Camp', tr: 'Gençlik ve Spor Bakanlığı — Vizyon Kampı' },
        period: { en: 'Feb 2026 – Present', tr: 'Şub 2026 – Günümüz' },
        text: {
          en: 'Supporting participants’ technical and personal growth — teamwork, communication and problem solving.',
          tr: 'Katılımcıların teknik ve kişisel gelişimine destek — takım çalışması, iletişim ve problem çözme.',
        },
        expId: 'vizyon-mentor',
      },
      {
        title: { en: 'Peer Guidance Training', tr: 'Akran Rehberliği Eğitimi' },
        org: { en: 'Vision Camp', tr: 'Vizyon Kampı' },
        period: { en: '8–12 Feb 2026', tr: '8–12 Şubat 2026' },
        text: {
          en: 'Trained in peer communication, resilience, psychological first aid, mediation and mentorship.',
          tr: 'Akran iletişimi, psikolojik sağlamlık, psikolojik ilk yardım, arabuluculuk ve mentörlük eğitimleri.',
        },
        certId: 'vizyon-peer',
      },
    ],
  },
  {
    id: 'leading',
    label: { en: 'Leading teams', tr: 'Takım liderliği' },
    statement: {
      en: 'Holding a team together under competition deadlines — while still writing code.',
      tr: 'Yarışma teslim tarihleri altında takımı bir arada tutmak — kod yazmaya devam ederken.',
    },
    items: [
      {
        title: { en: 'Team Captain', tr: 'Takım Kaptanı' },
        org: { en: 'TEKNOFEST 2026 Çelikkubbe Air Defense', tr: 'TEKNOFEST 2026 Çelikkubbe Hava Savunma' },
        period: { en: 'Apr – Sep 2026', tr: 'Nis – Eyl 2026' },
        text: {
          en: 'Coordinating the team and its technical work as captain and software developer.',
          tr: 'Kaptan ve yazılım geliştirici olarak takımı ve teknik çalışmaları koordine etmek.',
        },
        expId: 'celikkubbe',
      },
      {
        title: { en: 'Project Lead', tr: 'Proje Yürütücüsü' },
        org: { en: 'TÜBİTAK 2209-A', tr: 'TÜBİTAK 2209-A' },
        period: { en: 'Graduation project', tr: 'Bitirme projesi' },
        text: {
          en: 'Leading a funded research project from model to mobile app.',
          tr: 'Destekli bir araştırma projesini modelden mobil uygulamaya kadar yürütmek.',
        },
      },
      {
        title: { en: 'Software Developer', tr: 'Yazılım Geliştirici' },
        org: { en: 'TEKNOFEST Unmanned Ground Vehicle', tr: 'TEKNOFEST İnsansız Kara Aracı' },
        period: { en: 'Nov 2025 – Sep 2026', tr: 'Kas 2025 – Eyl 2026' },
        text: {
          en: 'Working in close collaboration with teammates on technical goals.',
          tr: 'Ekip üyeleriyle iş birliği içinde teknik hedefler üzerinde çalışmak.',
        },
        expId: 'ika',
      },
    ],
  },
  {
    id: 'sharing',
    label: { en: 'Sharing & community', tr: 'Paylaşım & topluluk' },
    statement: {
      en: 'Research is only finished when other people can use it.',
      tr: 'Araştırma, ancak başkaları kullanabildiğinde tamamlanmış olur.',
    },
    items: [
      {
        title: { en: 'International congress presentation', tr: 'Uluslararası kongre sunumu' },
        org: { en: '4th Int. Şirvanşahlar Congress · Azerbaijan', tr: '4. Uluslararası Şirvanşahlar Kongresi · Azerbaycan' },
        period: { en: '16–17 May 2026', tr: '16–17 Mayıs 2026' },
        text: {
          en: 'Presented the face recognition attendance system as an oral and technical presentation.',
          tr: 'Yüz tanıma ile yoklama sistemini sözlü ve teknik sunum olarak sundum.',
        },
        certId: 'sirvansahlar',
      },
      {
        title: { en: 'Vision Camp, 18th Term', tr: 'Vizyon Kampı, 18. Dönem' },
        org: { en: 'Ministry of Youth and Sports', tr: 'Gençlik ve Spor Bakanlığı' },
        period: { en: '14–19 Dec 2025', tr: '14–19 Aralık 2025' },
        text: {
          en: 'Participant in workshops spanning entrepreneurship, cyber security, research and innovation.',
          tr: 'Girişimcilik, siber güvenlik, araştırma ve inovasyon alanlarındaki atölyelere katılım.',
        },
        certId: 'vizyon-18',
      },
      {
        title: { en: 'LEVEL UP AI workshops', tr: 'LEVEL UP AI atölyeleri' },
        org: { en: 'Roketsan AI Hackathon', tr: 'Roketsan Yapay Zekâ Hackathonu' },
        period: { en: '19–21 Aug 2026', tr: '19–21 Ağustos 2026' },
        text: {
          en: 'Three sessions: AI agents, YOLO detection & tracking, sensor fusion for autonomous systems.',
          tr: 'Üç oturum: yapay zekâ ajanları, YOLO ile tespit & takip, otonom sistemler için sensör füzyonu.',
        },
        certId: 'roketsan-yolo',
      },
    ],
  },
]
