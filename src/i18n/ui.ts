/** Interface strings. Long-form content lives in src/data. */
const s = (en: string, tr: string) => ({ en, tr })

export const ui = {
  metaDescription: s(
    'Gökdeniz Duru is a computer engineer working on AI, computer vision and autonomous systems: a TÜBİTAK 2209-A face recognition attendance system, real-time YOLO detection on Jetson Nano for TEKNOFEST, and mentoring with T3 Foundation.',
    'Gökdeniz Duru; yapay zekâ, bilgisayarlı görü ve otonom sistemler üzerine çalışan bir bilgisayar mühendisi: TÜBİTAK 2209-A destekli yüz tanıma ile yoklama sistemi, TEKNOFEST için Jetson Nano üzerinde gerçek zamanlı YOLO tespiti ve T3 Vakfı ile mentörlük.',
  ),
  skip: s('Skip to content', 'İçeriğe geç'),

  // nav
  navAbout: s('About', 'Hakkımda'),
  navJourney: s('Experience', 'Deneyim'),
  navWork: s('Projects', 'Projeler'),
  navSkills: s('Skills', 'Yetkinlikler'),
  navCerts: s('Certificates', 'Sertifikalar'),
  navContact: s('Contact', 'İletişim'),
  menu: s('Menu', 'Menü'),
  closeMenu: s('Close menu', 'Menüyü kapat'),
  openMenu: s('Open menu', 'Menüyü aç'),
  themeToLight: s('Switch to light theme', 'Açık temaya geç'),
  themeToDark: s('Switch to dark theme', 'Koyu temaya geç'),
  langSwitch: s('Türkçe’ye geç', 'Switch to English'),
  home: s('Gökdeniz Duru — home', 'Gökdeniz Duru — ana sayfa'),

  // cursor labels (shown only inside marked zones)
  cursorScan: s('scanning', 'taranıyor'),
  cursorOpen: s('open', 'aç'),
  cursorView: s('view', 'görüntüle'),
  cursorDetect: s('face · detect', 'yüz · tespit'),

  // loader
  loading: s('Calibrating vision', 'Görüş kalibre ediliyor'),

  // hero
  heroEyebrow: s('Computer Engineer · AI & Computer Vision', 'Bilgisayar Mühendisi · Yapay Zekâ & Görü'),
  heroIntro: s(
    'I build systems that turn what a camera sees into a decision — from the model to the device it runs on. My work sits in AI, computer vision and autonomous systems, and I mentor young technologists along the way.',
    'Kameranın gördüğünü karara dönüştüren sistemler geliştiriyorum — modelden, çalıştığı cihaza kadar. Yapay zekâ, bilgisayarlı görü ve otonom sistemler üzerine çalışıyor, bu süreçte genç teknoloji meraklılarına mentörlük yapıyorum.',
  ),
  exploreWork: s('Explore my work', 'Projelerimi keşfet'),
  downloadCv: s('Download CV', 'CV’yi indir'),
  scrollHint: s('Scroll', 'Kaydır'),
  visionLabel: s('Live vision field — an isometric scene scanned by a detection loop', 'Canlı görüş alanı — bir tespit döngüsünün taradığı izometrik sahne'),
  pauseAnim: s('Pause animation', 'Animasyonu durdur'),
  playAnim: s('Play animation', 'Animasyonu başlat'),

  // pillars
  pillarsEyebrow: s('What I do', 'Ne yapıyorum'),
  pillarsSub: s(
    'Four threads run through everything I work on — and they are strongest when they meet.',
    'Üzerinde çalıştığım her şeyde dört iplik var — ve en güçlü oldukları yer birleştikleri nokta.',
  ),

  // about
  aboutEyebrow: s('About me', 'Hakkımda'),
  aboutBackground: s('Background', 'Arka plan'),
  aboutApproach: s('How I work', 'Nasıl çalışırım'),
  portraitAlt: s('Portrait of Gökdeniz Duru', 'Gökdeniz Duru portresi'),
  languages: s('Languages', 'Diller'),

  // journey
  journeyEyebrow: s('Experience', 'Deneyim'),
  journeySub: s(
    'Internships, engineering teams, university roles and mentorship — often at the same time. Select a role to read the details.',
    'Stajlar, mühendislik takımları, üniversite görevleri ve mentörlük — çoğu zaman aynı anda. Ayrıntılar için bir görev seçin.',
  ),
  filterAll: s('All', 'Tümü'),
  present: s('Present', 'Devam ediyor'),
  now: s('Now', 'Şu an'),
  months: s('months', 'ay'),
  month: s('month', 'ay'),
  selectedRole: s('Selected role', 'Seçili görev'),

  // projects
  workEyebrow: s('Projects', 'Projeler'),
  workSub: s(
    'Case studies from research, competitions, internships and client work. Open any project for the full story.',
    'Araştırma, yarışma, staj ve müşteri işlerinden vaka çalışmaları. Tüm hikâye için herhangi bir projeyi açın.',
  ),
  featured: s('Featured case study', 'Öne çıkan vaka çalışması'),
  openCase: s('Open case study', 'Vaka çalışmasını aç'),
  overview: s('Overview', 'Genel bakış'),
  problem: s('The problem', 'Problem'),
  solution: s('The solution', 'Çözüm'),
  myRole: s('My role', 'Rolüm'),
  stack: s('Technologies & tools', 'Teknolojiler & araçlar'),
  architecture: s('Architecture', 'Mimari'),
  highlights: s('Highlights', 'Öne çıkanlar'),
  links: s('Links', 'Bağlantılar'),
  githubProfile: s('GitHub profile', 'GitHub profili'),
  noPublicRepo: s(
    'No public repository or live demo is linked for this project. Ask me for a walkthrough.',
    'Bu proje için bağlantılı açık bir depo veya canlı demo yok. Bir tanıtım için bana yazabilirsiniz.',
  ),
  askWalkthrough: s('Ask for a walkthrough', 'Tanıtım iste'),
  close: s('Close', 'Kapat'),
  previous: s('Previous', 'Önceki'),
  next: s('Next', 'Sonraki'),
  pipelineHint: s('Select a stage to see what it does.', 'Ne yaptığını görmek için bir aşama seçin.'),
  stage: s('Stage', 'Aşama'),

  // skills
  skillsEyebrow: s('Technical skills', 'Teknik yetkinlikler'),
  skillsSub: s(
    'No progress bars, no invented percentages. Select a skill to see where I actually used it.',
    'İlerleme çubuğu yok, uydurma yüzdeler yok. Gerçekte nerede kullandığımı görmek için bir yetkinlik seçin.',
  ),
  evidence: s('Where it shows up', 'Nerede karşınıza çıkıyor'),
  evidenceEmpty: s('Listed on my CV.', 'CV’mde yer alıyor.'),
  softSkills: s('Ways of working', 'Çalışma biçimi'),
  pickSkill: s('Select a skill above', 'Yukarıdan bir yetkinlik seçin'),

  // certificates
  certsEyebrow: s('Certificates & education', 'Sertifikalar & eğitim'),
  certsSub: s(
    'Click any certificate to read it in full or open the original PDF.',
    'Tamamını okumak veya orijinal PDF’i açmak için herhangi bir sertifikaya tıklayın.',
  ),
  openPdf: s('Open original PDF', 'Orijinal PDF’i aç'),
  download: s('Download', 'İndir'),
  issuedBy: s('Issued by', 'Veren kurum'),
  date: s('Date', 'Tarih'),
  category: s('Category', 'Kategori'),
  certificates: s('certificates', 'sertifika'),
  education: s('Education', 'Eğitim'),
  viewCertificate: s('View certificate', 'Sertifikayı görüntüle'),
  imageLoadError: s('Preview could not be loaded. The original file is still available below.', 'Önizleme yüklenemedi. Orijinal dosya aşağıda hâlâ erişilebilir.'),

  // contact
  contactEyebrow: s('Contact', 'İletişim'),
  contactSub: s(
    'I’m open to roles and collaborations in AI, computer vision, autonomous systems and software engineering — and to communities that want a mentor.',
    'Yapay zekâ, bilgisayarlı görü, otonom sistemler ve yazılım mühendisliği alanlarındaki pozisyonlara ve iş birliklerine — ve mentör arayan topluluklara açığım.',
  ),
  email: s('Email', 'E-posta'),
  copy: s('Copy', 'Kopyala'),
  copied: s('Copied', 'Kopyalandı'),
  copyFailed: s('Copy failed — select it manually', 'Kopyalanamadı — elle seçin'),
  location: s('Location', 'Konum'),
  formName: s('Your name', 'Adınız'),
  formEmail: s('Your email', 'E-posta adresiniz'),
  formTopic: s('Topic', 'Konu'),
  formMessage: s('Message', 'Mesaj'),
  topicRole: s('A role', 'Bir pozisyon'),
  topicProject: s('A project', 'Bir proje'),
  topicMentor: s('Mentorship / talk', 'Mentörlük / konuşma'),
  topicOther: s('Something else', 'Başka bir konu'),
  formSend: s('Send message', 'Mesajı gönder'),
  formSending: s('Sending…', 'Gönderiliyor…'),
  formCompose: s('Compose email', 'E-postayı oluştur'),
  formSent: s('Thanks — your message is on its way. I’ll reply by email.', 'Teşekkürler — mesajın ulaştı. E-posta ile dönüş yapacağım.'),
  formNote: s(
    'A quick human check (Cloudflare Turnstile) keeps spam out. You can send one message every 10 minutes.',
    'Kısa bir insan doğrulaması (Cloudflare Turnstile) spam’i engeller. 10 dakikada bir mesaj gönderebilirsin.',
  ),
  formNoteMailto: s(
    'The button opens your own email app with the message filled in, addressed to me.',
    'Buton, mesajın doldurulmuş ve bana adreslenmiş şekilde kendi e-posta uygulamanı açar.',
  ),
  formRequired: s('Please fill in your name, email and a message.', 'Lütfen adını, e-posta adresini ve mesajını yaz.'),
  formEmailInvalid: s('That email address doesn’t look right.', 'Bu e-posta adresi geçerli görünmüyor.'),
  formCaptcha: s('Please complete the verification first.', 'Lütfen önce doğrulamayı tamamla.'),
  formCaptchaFailed: s('Verification failed — please try again.', 'Doğrulama başarısız oldu — lütfen tekrar dene.'),
  formCaptchaLoad: s('The verification couldn’t load. Refresh the page, or email me directly.', 'Doğrulama yüklenemedi. Sayfayı yenile ya da bana doğrudan e-posta gönder.'),
  formCooldown: s('You just sent a message — please wait a few minutes before sending another.', 'Az önce bir mesaj gönderdin — yenisi için lütfen birkaç dakika bekle.'),
  formRateLimited: s('Too many messages from this connection. Please try again in an hour.', 'Bu bağlantıdan çok fazla mesaj gönderildi. Lütfen bir saat sonra tekrar dene.'),
  formServerError: s('The message couldn’t be sent. Please email me directly at the address on the left.', 'Mesaj gönderilemedi. Lütfen soldaki adrese doğrudan e-posta gönder.'),
  formOpened: s('Your email app should open now. If nothing happened, write to me directly at', 'E-posta uygulaman şimdi açılmalı. Bir şey olmadıysa doğrudan şu adrese yaz:'),
  footerLine: s(
    'When every pixel is understood, a clear decision can appear.',
    'Her piksel anlaşıldığında, net bir karar ortaya çıkabilir.',
  ),
  backToTop: s('Back to top', 'Başa dön'),
  rights: s('Designed & built with care.', 'Özenle tasarlandı ve geliştirildi.'),
} as const

export type UIKey = keyof typeof ui
