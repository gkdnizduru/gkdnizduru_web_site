import type { Lang } from './LanguageContext'

/**
 * Generic terms used as tags/skill names. Product and library names (Python, YOLO, Flask…)
 * stay as they are in both languages; descriptive terms are translated so Turkish pages
 * never mix languages.
 */
const TR: Record<string, string> = {
  Mentorship: 'Mentörlük',
  Leadership: 'Liderlik',
  Workshops: 'Atölyeler',
  'Data management': 'Veri yönetimi',
  'Team leadership': 'Takım liderliği',
  Software: 'Yazılım',
  Defense: 'Savunma',
  Networks: 'Ağlar',
  Systems: 'Sistemler',
  Support: 'Teknik destek',
  'Deep learning': 'Derin öğrenme',
  'Object detection': 'Nesne tespiti',
  Coordination: 'Koordinasyon',
  'Machine learning': 'Makine öğrenmesi',
  'Data analysis': 'Veri analizi',
  'Software development': 'Yazılım geliştirme',
  'Model evaluation': 'Model değerlendirme',
  'Cosine distance': 'Cosine distance',
  'Generative AI': 'Üretken yapay zekâ',
  'AI agents': 'Yapay zekâ ajanları',
  'Prompt engineering': 'Prompt mühendisliği',
  'Image processing': 'Görüntü işleme',
  'Autonomous systems': 'Otonom sistemler',
  'System & network support': 'Sistem & ağ desteği',
  Input: 'Girdi',
  Camera: 'Kamera',
  Autonomy: 'Otonomi',
}

export function term(s: string, lang: Lang) {
  return lang === 'tr' ? (TR[s] ?? s) : s
}
