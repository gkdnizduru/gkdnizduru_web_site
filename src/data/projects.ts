import type { L } from '../i18n/LanguageContext'

export type Visual = 'face' | 'ugv' | 'radar' | 'risk' | 'shop' | 'blog'

export type Stage = { name: string; detail: L }

export type Project = {
  id: string
  title: L
  kicker: L
  period: L
  badges: L[]
  summary: L
  overview: L
  problem: L
  solution: L
  role: L
  stack: string[]
  architecture?: Stage[]
  highlights: L[]
  visual: Visual
  /** Only real links. None are invented. */
  links: { label: L; url: string }[]
}

/** Source of truth: CV "AKADEMİK VE KİŞİSEL PROJELER", experience entries and the congress certificate. */
export const projects: Project[] = [
  {
    id: 'face-attendance',
    title: { en: 'AI-Powered Face Recognition Attendance System', tr: 'Yapay Zekâ Destekli Yüz Tanıma ile Otomatik Yoklama Sistemi' },
    kicker: { en: 'Graduation project · TÜBİTAK 2209-A', tr: 'Bitirme projesi · TÜBİTAK 2209-A' },
    period: { en: 'Hitit University', tr: 'Hitit Üniversitesi' },
    badges: [
      { en: 'TÜBİTAK 2209-A supported', tr: 'TÜBİTAK 2209-A destekli' },
      { en: 'Presented in Azerbaijan, May 2026', tr: 'Azerbaycan’da sunuldu, Mayıs 2026' },
    ],
    summary: {
      en: 'An end-to-end system that recognises students from a classroom image and takes attendance automatically — AI service, backend, database and mobile apps.',
      tr: 'Sınıf görüntüsünden öğrencileri tanıyıp yoklamayı otomatik alan uçtan uca bir sistem — yapay zekâ servisi, backend, veritabanı ve mobil uygulamalar.',
    },
    overview: {
      en: 'A complete attendance platform built around a face recognition pipeline. A classroom image goes in; identified students, attendance records, rates and reports come out — for both teachers and students.',
      tr: 'Bir yüz tanıma hattı etrafında kurulmuş eksiksiz bir yoklama platformu. Sınıf görüntüsü girer; tanınan öğrenciler, yoklama kayıtları, katılım oranları ve raporlar çıkar — hem öğretmenler hem öğrenciler için.',
    },
    problem: {
      en: 'Attendance is still commonly taken by hand: it uses lecture time and depends on manual records that are hard to keep consistent and report on.',
      tr: 'Yoklama hâlâ çoğunlukla elle alınıyor: ders süresinden yiyor ve tutarlı tutulması, raporlanması zor olan manuel kayıtlara dayanıyor.',
    },
    solution: {
      en: 'Detect every face with YOLOv8n-face, extract a 512-dimensional embedding with FaceNet512 (via DeepFace), and match identities by cosine distance. A Flask AI service talks to a Laravel REST API backed by PostgreSQL; a Flutter app gives teachers and students their own interfaces.',
      tr: 'Her yüzü YOLOv8n-face ile tespit et, FaceNet512 (DeepFace) ile 512 boyutlu embedding çıkar ve kimlikleri cosine distance ile eşleştir. Flask yapay zekâ servisi, PostgreSQL destekli Laravel REST API ile konuşur; Flutter uygulaması öğretmen ve öğrencilere ayrı arayüzler sunar.',
    },
    role: {
      en: 'Project lead. I developed the detection, feature extraction and recognition pipeline, the Flask AI service and its Laravel integration, the PostgreSQL data model, and the Flutter mobile app — then presented the work at an international congress.',
      tr: 'Proje yürütücüsü. Tespit, özellik çıkarımı ve tanıma hattını, Flask yapay zekâ servisini ve Laravel entegrasyonunu, PostgreSQL veri modelini ve Flutter mobil uygulamasını geliştirdim — ardından çalışmayı uluslararası bir kongrede sundum.',
    },
    stack: ['Python', 'YOLOv8n-face', 'DeepFace', 'FaceNet512', 'Cosine distance', 'Flask', 'Laravel REST API', 'PostgreSQL', 'Flutter'],
    architecture: [
      { name: 'Input', detail: { en: 'A classroom camera frame or uploaded photo enters the AI service.', tr: 'Sınıf kamerasından bir kare veya yüklenen fotoğraf yapay zekâ servisine girer.' } },
      { name: 'YOLOv8n-face', detail: { en: 'Locates every face in the frame and crops it for the next stage.', tr: 'Karedeki her yüzü bulur ve bir sonraki aşama için kırpar.' } },
      { name: 'FaceNet512', detail: { en: 'Turns each face into a 512-dimensional embedding (via DeepFace).', tr: 'Her yüzü 512 boyutlu bir embedding’e dönüştürür (DeepFace ile).' } },
      { name: 'Cosine distance', detail: { en: 'Compares embeddings against enrolled students to match identities.', tr: 'Embedding’leri kayıtlı öğrencilerle karşılaştırarak kimlikleri eşleştirir.' } },
      { name: 'Flask · Laravel', detail: { en: 'Flask serves the model; the Laravel REST API stores results in PostgreSQL — students, courses, users, face vectors, attendance.', tr: 'Flask modeli sunar; Laravel REST API sonuçları PostgreSQL’e yazar — öğrenciler, dersler, kullanıcılar, yüz vektörleri, yoklamalar.' } },
      { name: 'Flutter', detail: { en: 'Separate teacher and student apps: attendance, schedules, attendance rates, history and reports.', tr: 'Ayrı öğretmen ve öğrenci uygulamaları: yoklama, ders programı, katılım oranı, geçmiş ve raporlar.' } },
    ],
    highlights: [
      { en: 'Modules: automatic attendance, student management, course schedule, attendance-rate calculation, attendance history and reporting.', tr: 'Modüller: otomatik yoklama, öğrenci yönetimi, ders programı, katılım oranı hesaplama, yoklama geçmişi ve raporlama.' },
      { en: 'Presented at the 4th International Şirvanşahlar Scientific Research and Innovation Congress, 16–17 May 2026, Azerbaijan.', tr: '4. Uluslararası Şirvanşahlar Bilimsel Araştırma ve İnovasyon Kongresi’nde sunuldu, 16–17 Mayıs 2026, Azerbaycan.' },
    ],
    visual: 'face',
    links: [],
  },
  {
    id: 'ugv',
    title: { en: 'Unmanned Ground Vehicle — Real-Time Perception', tr: 'İnsansız Kara Aracı — Gerçek Zamanlı Algılama' },
    kicker: { en: 'TEKNOFEST · Autonomous systems', tr: 'TEKNOFEST · Otonom sistemler' },
    period: { en: 'Nov 2025 – Sep 2026', tr: 'Kas 2025 – Eyl 2026' },
    badges: [{ en: 'Edge AI on Jetson Nano', tr: 'Jetson Nano’da uç yapay zekâ' }],
    summary: {
      en: 'Image processing and real-time object detection on a Jetson Nano, feeding AI-based algorithms for the vehicle’s autonomous tasks.',
      tr: 'Jetson Nano üzerinde görüntü işleme ve gerçek zamanlı nesne tespiti; aracın otonom görevleri için yapay zekâ tabanlı algoritmaları besler.',
    },
    overview: {
      en: 'Perception software for a TEKNOFEST unmanned ground vehicle: the camera feed is processed on board, objects are detected in real time, and the results drive autonomous behaviour — with a PyQt5 interface for the team.',
      tr: 'Bir TEKNOFEST insansız kara aracı için algılama yazılımı: kamera akışı araç üzerinde işlenir, nesneler gerçek zamanlı tespit edilir ve sonuçlar otonom davranışı yönlendirir — takım için bir PyQt5 arayüzüyle.',
    },
    problem: {
      en: 'An autonomous vehicle has to understand its surroundings on its own hardware, in real time, without a powerful server behind it.',
      tr: 'Otonom bir araç, arkasında güçlü bir sunucu olmadan, kendi donanımında ve gerçek zamanlı olarak çevresini anlamak zorundadır.',
    },
    solution: {
      en: 'Run OpenCV and YOLO on a Jetson Nano for on-board detection, and build AI-based algorithms on top of the detections to carry out autonomous tasks.',
      tr: 'Araç üstü tespit için Jetson Nano’da OpenCV ve YOLO çalıştır; otonom görevleri yerine getirmek için tespitlerin üzerine yapay zekâ tabanlı algoritmalar kur.',
    },
    role: {
      en: 'Software developer. I developed the image processing and real-time detection work, contributed to autonomy algorithms and solved technical problems together with the team.',
      tr: 'Yazılım geliştirici. Görüntü işleme ve gerçek zamanlı tespit çalışmalarını geliştirdim, otonomi algoritmalarına katkı verdim ve teknik problemleri takımla birlikte çözdüm.',
    },
    stack: ['Python', 'Jetson Nano', 'YOLO', 'OpenCV', 'PyQt5'],
    architecture: [
      { name: 'Camera', detail: { en: 'On-board camera stream.', tr: 'Araç üstü kamera akışı.' } },
      { name: 'Jetson Nano', detail: { en: 'Edge computer that runs the whole perception stack on the vehicle.', tr: 'Tüm algılama yığınını araç üzerinde çalıştıran uç bilgisayar.' } },
      { name: 'OpenCV · YOLO', detail: { en: 'Image processing and real-time object detection.', tr: 'Görüntü işleme ve gerçek zamanlı nesne tespiti.' } },
      { name: 'Autonomy', detail: { en: 'AI-based algorithms that turn detections into autonomous actions.', tr: 'Tespitleri otonom eylemlere dönüştüren yapay zekâ tabanlı algoritmalar.' } },
      { name: 'PyQt5', detail: { en: 'Desktop interface used by the team.', tr: 'Takımın kullandığı masaüstü arayüz.' } },
    ],
    highlights: [
      { en: 'Real-time detection on embedded hardware.', tr: 'Gömülü donanımda gerçek zamanlı tespit.' },
      { en: 'Close collaboration with the team towards competition goals.', tr: 'Yarışma hedeflerine yönelik ekip içi yakın iş birliği.' },
    ],
    visual: 'ugv',
    links: [],
  },
  {
    id: 'celikkubbe',
    title: { en: 'Çelikkubbe Air Defense Systems', tr: 'Çelikkubbe Hava Savunma Sistemleri' },
    kicker: { en: 'TEKNOFEST 2026 · Team captain', tr: 'TEKNOFEST 2026 · Takım kaptanı' },
    period: { en: 'Apr 2026 – Sep 2026', tr: 'Nis 2026 – Eyl 2026' },
    badges: [{ en: 'Team captain', tr: 'Takım kaptanı' }],
    summary: {
      en: 'Leading a TEKNOFEST air defense team as captain while writing software for the system.',
      tr: 'Bir TEKNOFEST hava savunma takımına kaptan olarak liderlik ederken sistemin yazılımını geliştirmek.',
    },
    overview: {
      en: 'A TEKNOFEST 2026 air defense systems competition entry, where I was both team captain and software developer.',
      tr: 'TEKNOFEST 2026 Çelikkubbe Hava Savunma Sistemleri Yarışması’na katılan bir takım; hem takım kaptanı hem yazılım geliştiricisiydim.',
    },
    problem: {
      en: 'A competition project needs working software and a team that stays coordinated under deadlines.',
      tr: 'Bir yarışma projesi hem çalışan bir yazılıma hem de teslim tarihleri altında koordineli kalan bir takıma ihtiyaç duyar.',
    },
    solution: {
      en: 'Run the software development process actively while coordinating the team and its technical work.',
      tr: 'Yazılım geliştirme sürecinde aktif rol alırken takımı ve teknik çalışmaları koordine etmek.',
    },
    role: {
      en: 'Team captain and software developer — team coordination plus hands-on software development.',
      tr: 'Takım kaptanı ve yazılım geliştirici — takım koordinasyonu ve uygulamalı yazılım geliştirme.',
    },
    stack: ['Software development', 'Team leadership', 'Coordination'],
    highlights: [{ en: 'Responsible for both people and code.', tr: 'Hem insanlardan hem koddan sorumlu.' }],
    visual: 'radar',
    links: [],
  },
  {
    id: 'forest-fire',
    title: { en: 'Forest Fire Risk Prediction', tr: 'Orman Yangını Risk Tahmini' },
    kicker: { en: 'Internship · General Directorate of Forestry', tr: 'Staj · Orman Genel Müdürlüğü' },
    period: { en: 'Jul – Aug 2024', tr: 'Tem – Ağu 2024' },
    badges: [{ en: 'Real public-sector problem', tr: 'Gerçek kamu problemi' }],
    summary: {
      en: 'A machine learning model that estimates forest fire risk in advance, built on real data.',
      tr: 'Orman yangını riskini önceden tahmin eden, gerçek veriler üzerine kurulmuş bir makine öğrenmesi modeli.',
    },
    overview: {
      en: 'During my internship at the General Directorate of Forestry I developed an ML model to predict forest fire risk ahead of time.',
      tr: 'Orman Genel Müdürlüğü’ndeki stajımda orman yangını riskini önceden tahmin eden bir makine öğrenmesi modeli geliştirdim.',
    },
    problem: {
      en: 'Knowing where fire risk is high before a fire starts helps an institution plan and act earlier.',
      tr: 'Yangın başlamadan riskin nerede yüksek olduğunu bilmek, kurumun daha erken planlayıp harekete geçmesine yardımcı olur.',
    },
    solution: {
      en: 'Preprocess and analyse fire-related data in Python, train a predictive model, and compare its performance across several metrics.',
      tr: 'Yangınla ilişkili verileri Python ile ön işleyip analiz etmek, bir tahmin modeli eğitmek ve performansını farklı metriklerle karşılaştırmak.',
    },
    role: {
      en: 'Intern — data preprocessing, analysis, modelling and evaluation.',
      tr: 'Stajyer — veri ön işleme, analiz, modelleme ve değerlendirme.',
    },
    stack: ['Python', 'Machine learning', 'Data analysis', 'Model evaluation'],
    highlights: [{ en: 'Applied data science to a real public-institution problem.', tr: 'Veri bilimini gerçek bir kamu kurumu problemine uyguladım.' }],
    visual: 'risk',
    links: [],
  },
  {
    id: 'ecommerce',
    title: { en: 'Automotive Spare Parts E-Commerce', tr: 'Otomotiv Yedek Parça E-Ticaret' },
    kicker: { en: 'Web application', tr: 'Web uygulaması' },
    period: { en: 'Dec 2024', tr: 'Ara 2024' },
    badges: [],
    summary: {
      en: 'A responsive storefront with product filtering and a dynamic cart.',
      tr: 'Ürün filtreleme ve dinamik sepete sahip responsive bir mağaza.',
    },
    overview: {
      en: 'An e-commerce web application for automotive spare parts, built in React.',
      tr: 'React ile geliştirilmiş, otomotiv yedek parçaları için bir e-ticaret web uygulaması.',
    },
    problem: {
      en: 'Spare parts catalogues are large; buyers need to narrow them down quickly on any device.',
      tr: 'Yedek parça katalogları büyüktür; alıcıların her cihazda hızla daraltabilmesi gerekir.',
    },
    solution: {
      en: 'Product filtering, dynamic cart management and a responsive interface.',
      tr: 'Ürün filtreleme, dinamik sepet yönetimi ve responsive arayüz.',
    },
    role: { en: 'Developer — interface and application logic.', tr: 'Geliştirici — arayüz ve uygulama mantığı.' },
    stack: ['React', 'JavaScript', 'CSS'],
    highlights: [{ en: 'Filtering, dynamic cart, responsive layout.', tr: 'Filtreleme, dinamik sepet, responsive yerleşim.' }],
    visual: 'shop',
    links: [],
  },
  {
    id: 'law-blog',
    title: { en: 'Legal Consultancy & Blog Platform', tr: 'Hukuk Danışmanlığı & Blog Platformu' },
    kicker: { en: 'Website', tr: 'Web sitesi' },
    period: { en: 'Web', tr: 'Web' },
    badges: [],
    summary: {
      en: 'A corporate site with article management, SEO-friendly structure and appointment/contact forms.',
      tr: 'Makale yönetimi, SEO uyumlu yapı ve randevu/iletişim formlarına sahip kurumsal bir site.',
    },
    overview: {
      en: 'A WordPress site for a legal consultancy, combining a blog with corporate pages.',
      tr: 'Bir hukuk danışmanlığı için blog ile kurumsal sayfaları birleştiren bir WordPress sitesi.',
    },
    problem: {
      en: 'A consultancy needs to publish expertise, be found in search and make it easy for clients to reach out.',
      tr: 'Bir danışmanlığın uzmanlığını yayımlaması, aramalarda bulunması ve müşterilerin kolayca ulaşabilmesi gerekir.',
    },
    solution: {
      en: 'Article management, an SEO-friendly content structure and integrated appointment and contact forms.',
      tr: 'Makale yönetimi, SEO uyumlu içerik yapısı ve entegre randevu/iletişim formları.',
    },
    role: { en: 'Developer — site build and content structure.', tr: 'Geliştirici — site kurulumu ve içerik yapısı.' },
    stack: ['WordPress', 'HTML', 'CSS'],
    highlights: [{ en: 'SEO-friendly article structure with integrated forms.', tr: 'Entegre formlarla SEO uyumlu makale yapısı.' }],
    visual: 'blog',
    links: [],
  },
]
