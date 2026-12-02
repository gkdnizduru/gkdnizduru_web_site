import type { L } from '../i18n/LanguageContext'

/** Evidence ids point to projects (p:), experience (e:) or certificates (c:). */
export type Skill = { name: string; evidence: string[] }
export type SkillGroup = { id: string; title: L; skills: Skill[] }

/** Source of truth: CV "TEKNİK YETKİNLİKLER" plus tools named in CV projects. No levels are assigned. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'lang',
    title: { en: 'Languages', tr: 'Diller' },
    skills: [
      { name: 'Python', evidence: ['p:face-attendance', 'p:ugv', 'p:forest-fire', 'e:peak', 'c:turkcell-py101', 'c:turkcell-py201'] },
      { name: 'SQL', evidence: ['p:face-attendance'] },
      { name: 'JavaScript', evidence: ['p:ecommerce'] },
      { name: 'HTML', evidence: ['p:law-blog'] },
      { name: 'CSS', evidence: ['p:ecommerce', 'p:law-blog'] },
    ],
  },
  {
    id: 'ml',
    title: { en: 'AI & Machine Learning', tr: 'Yapay Zekâ & Makine Öğrenmesi' },
    skills: [
      { name: 'Machine learning', evidence: ['p:forest-fire', 'e:ogm', 'e:peak', 'c:huawei-dsml'] },
      { name: 'Deep learning', evidence: ['e:peak'] },
      { name: 'PyTorch', evidence: [] },
      { name: 'TensorFlow', evidence: [] },
      { name: 'Data analysis', evidence: ['p:forest-fire', 'e:ogm', 'e:peak'] },
      { name: 'Generative AI', evidence: ['c:ibm-genai', 'c:akbank'] },
      { name: 'AI agents', evidence: ['c:ibm-bootcamp', 'c:ibm-agents', 'c:roketsan-agent'] },
      { name: 'Prompt engineering', evidence: ['c:turkcell-prompt'] },
    ],
  },
  {
    id: 'cv',
    title: { en: 'Computer Vision', tr: 'Bilgisayarlı Görü' },
    skills: [
      { name: 'OpenCV', evidence: ['p:ugv', 'e:ika'] },
      { name: 'YOLO', evidence: ['p:ugv', 'e:ika', 'c:roketsan-yolo'] },
      { name: 'YOLOv8n-face', evidence: ['p:face-attendance'] },
      { name: 'DeepFace', evidence: ['p:face-attendance'] },
      { name: 'FaceNet512', evidence: ['p:face-attendance'] },
      { name: 'Image processing', evidence: ['p:ugv', 'e:peak'] },
      { name: 'Object detection', evidence: ['p:ugv', 'e:peak', 'e:ika'] },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend & Data', tr: 'Backend & Veri' },
    skills: [
      { name: 'Flask', evidence: ['p:face-attendance'] },
      { name: 'Laravel REST API', evidence: ['p:face-attendance'] },
      { name: 'PostgreSQL', evidence: ['p:face-attendance'] },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Mobile & Web', tr: 'Mobil & Web' },
    skills: [
      { name: 'Flutter', evidence: ['p:face-attendance'] },
      { name: 'React', evidence: ['p:ecommerce'] },
      { name: 'PyQt5', evidence: ['p:ugv'] },
      { name: 'WordPress', evidence: ['p:law-blog'] },
    ],
  },
  {
    id: 'hw',
    title: { en: 'Embedded & Systems', tr: 'Gömülü & Sistemler' },
    skills: [
      { name: 'Jetson Nano', evidence: ['p:ugv', 'e:ika'] },
      { name: 'Autonomous systems', evidence: ['p:ugv', 'c:roketsan-sensor'] },
      { name: 'System & network support', evidence: ['e:bidb', 'c:huawei-networks'] },
      { name: 'Microsoft Office', evidence: [] },
    ],
  },
]

export const softSkills: L[] = [
  { en: 'Analytical thinking', tr: 'Analitik düşünme' },
  { en: 'Problem solving', tr: 'Problem çözme' },
  { en: 'Effective communication', tr: 'Etkili iletişim' },
  { en: 'Teamwork & collaboration', tr: 'Takım çalışması & iş birliği' },
  { en: 'Organisation & planning', tr: 'Organizasyon ve planlama' },
  { en: 'Stakeholder management', tr: 'Paydaş ilişkileri ve yönetimi' },
  { en: 'Crisis management', tr: 'Kriz yönetimi' },
  { en: 'Time management', tr: 'Zaman yönetimi' },
  { en: 'Taking responsibility', tr: 'Sorumluluk alma' },
  { en: 'Attention to detail', tr: 'Detay odaklılık' },
  { en: 'Openness to learning', tr: 'Öğrenmeye açıklık' },
  { en: 'Adaptability', tr: 'Uyum sağlama' },
  { en: 'Reporting & documentation', tr: 'Raporlama ve dokümantasyon' },
]
