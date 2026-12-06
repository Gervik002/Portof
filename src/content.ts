export type Lang = 'id' | 'en'
type T = { id: string; en: string }
export const t = (v: T, l: Lang) => v[l]

export const person = {
  name: 'Gervic Nathanael Kawengian',
  short: 'Nathanael',
  kana: 'ゲルビック・ナサナエル・カウェンジアン',
  email: 'gervickawengian@gmail.com',
  whatsapp: '6281244476514',
  github: 'https://github.com/Gervik002',
  linkedin: 'https://www.linkedin.com/in/gervic-k-4a50a9389',
  instagram: 'https://instagram.com/gervicnthnl_',
  igHandle: '@gervicnthnl_',
}

export const ui = {
  nav: {
    work: { id: 'Karya', en: 'Work' },
    journey: { id: 'Perjalanan', en: 'Journey' },
    notes: { id: 'Pencapaian', en: 'Recognition' },
    contact: { id: 'Kontak', en: 'Contact' },
  },
  role: {
    id: 'Machine Learning × Biomedical Engineering',
    en: 'Machine Learning × Biomedical Engineering',
  },
  heroLead: {
    id: 'Saya membangun model deep learning yang bisa dijelaskan — untuk membaca rontgen dada, memetakan risiko longsor, dan membuat data terasa dekat.',
    en: 'I build deep learning models that can explain themselves — reading chest X-rays, mapping landslide risk, and making data feel close.',
  },
  heroAff: {
    id: 'Mahasiswa S1 Universitas Sam Ratulangi · eks-pelajar pertukaran Saga University',
    en: 'Undergraduate at Sam Ratulangi University · former exchange student at Saga University',
  },
  scroll: { id: 'Gulir', en: 'Scroll' },
  now: { id: 'Sekarang', en: 'Now' },
  nowText: {
    id: 'Menyelesaikan skripsi tentang arsitektur Two-Stream Cross-Attention untuk kerentanan longsor di Asia Tenggara.',
    en: 'Finishing my thesis on a Two-Stream Cross-Attention architecture for landslide vulnerability in Southeast Asia.',
  },
  aboutTitle: { id: 'Tentang', en: 'About' },
  about: [
    {
      id: 'Nama saya Gervic Nathanael Kawengian — kebanyakan orang memanggil saya Nathanael, dari nama tengah saya. Saya tumbuh di antara dua kota: Manado dan Saga, Jepang.',
      en: 'My name is Gervic Nathanael Kawengian — most people call me Nathanael, after my middle name. I grew up between two cities: Manado and Saga, Japan.',
    },
    {
      id: 'Saya pindah ke Jepang sejak TK dan kembali ke Manado saat SD. Karena itu bahasa Jepang saya bukan hasil kursus: saya berbicara dengan intonasi penutur asli, di samping bahasa Indonesia dan Inggris.',
      en: 'I moved to Japan in kindergarten and came back to Manado in primary school, so my Japanese was not learned in a classroom: I speak it with native intonation, alongside Indonesian and English.',
    },
    {
      id: 'Bertahun-tahun kemudian saya kembali ke Saga sebagai pelajar pertukaran, meneliti deep learning untuk skrining penyakit paru, dan membiayai hidup dengan bekerja paruh waktu di rumah sakit setempat. Satu hal yang konsisten: saya cepat beradaptasi.',
      en: 'Years later I returned to Saga as an exchange student, researching deep learning for lung disease screening and supporting myself with a part-time job at a local hospital. One constant: I adapt fast.',
    },
  ],
  languages: { id: 'Bahasa', en: 'Languages' },
  workTitle: { id: 'Karya terpilih', en: 'Selected work' },
  workHint: {
    id: 'Arahkan kursor untuk pratinjau, klik untuk detail.',
    en: 'Hover to preview, click for details.',
  },
  open: { id: 'Buka', en: 'Open' },
  close: { id: 'Tutup', en: 'Close' },
  repo: { id: 'Lihat repositori', en: 'View repository' },
  role_: { id: 'Peran', en: 'Role' },
  stack: { id: 'Teknologi', en: 'Stack' },
  results: { id: 'Hasil', en: 'Results' },
  journeyTitle: { id: 'Manado ⇄ Saga', en: 'Manado ⇄ Saga' },
  journeyLead: {
    id: 'Dua kota, 2.900 km, dan satu lingkungan kecil bernama Honjō yang terus muncul kembali.',
    en: 'Two cities, 2,900 km apart, and one small neighbourhood called Honjō that keeps coming back.',
  },
  notesTitle: { id: 'Pencapaian & pengalaman', en: 'Recognition & experience' },
  skillsTitle: { id: 'Keahlian', en: 'Skills' },
  contactTitle: { id: 'Mari bicara.', en: "Let's talk." },
  contactLead: {
    id: 'Terbuka untuk riset, magang, dan kolaborasi di bidang machine learning dan teknologi medis — dalam bahasa Indonesia, English, atau 日本語.',
    en: 'Open to research, internships, and collaborations in machine learning and medical technology — in Indonesian, English, or 日本語.',
  },
  copy: { id: 'Salin', en: 'Copy' },
  copied: { id: 'Tersalin', en: 'Copied' },
  credits: { id: 'Kredit foto', en: 'Photo credits' },
  basedIn: { id: 'Berbasis di Winangun, Manado', en: 'Based in Winangun, Manado' },
}

export type Metric = { label: string; value: number; suffix?: string; max?: number }

export type Project = {
  slug: string
  year: string
  title: T
  kicker: T
  summary: T
  body: T[]
  role: T
  stack: string[]
  metrics?: Metric[]
  cover: string
  gallery: { src: string; cap: T }[]
  repo: string
  badge?: T
  matrix?: boolean
}

export const projects: Project[] = [
  {
    slug: 'lung',
    year: '2026',
    title: { id: 'Skrining Penyakit Paru dari Rontgen Dada', en: 'Lung Disease Screening from Chest X-Rays' },
    kicker: { id: 'Deep learning · Citra medis', en: 'Deep learning · Medical imaging' },
    summary: {
      id: 'DenseNet121 + Grad-CAM yang mengklasifikasi rontgen dada ke Normal, Pneumonia, dan Kanker Paru — dipresentasikan di IEICE General Conference 2026, Fukuoka.',
      en: 'DenseNet121 + Grad-CAM classifying chest X-rays into Normal, Pneumonia and Lung Cancer — presented at the IEICE General Conference 2026, Fukuoka.',
    },
    body: [
      {
        id: 'Rontgen dada adalah alat pemeriksaan paru yang paling murah dan cepat, tetapi membacanya butuh waktu dan keahlian. Proyek ini membangun sistem skrining awal — bukan diagnosis otomatis — yang membantu dokter memprioritaskan kasus yang dicurigai abnormal.',
        en: 'Chest X-rays are the cheapest, fastest lung exam available, but reading them takes time and expertise. This project builds a preliminary screening system — not an automated diagnosis — that helps physicians prioritise suspected abnormal cases.',
      },
      {
        id: 'DenseNet121 di-fine-tune dari bobot ImageNet pada 3 kelas × 2.000 citra latih (dataset pediatrik Guangzhou dan NIH ChestX-ray14). Grad-CAM menampilkan area paru yang memengaruhi prediksi agar keputusan model bisa diperiksa klinisi. Seluruh pelatihan berjalan di CPU — relevan untuk fasilitas kesehatan dengan sumber daya terbatas.',
        en: 'DenseNet121 was fine-tuned from ImageNet weights on 3 classes × 2,000 training images (the Guangzhou paediatric dataset and NIH ChestX-ray14). Grad-CAM highlights the lung regions behind each prediction so clinicians can audit the model. Training ran entirely on CPU — relevant for low-resource clinics.',
      },
      {
        id: 'Model sangat baik mengenali kasus normal (F1 92,7%), sementara pneumonia dan kanker paru masih sering tertukar karena pola radiografisnya mirip — temuan yang jujur dan menjadi arah riset berikutnya.',
        en: 'The model is strong at recognising normal cases (F1 92.7%), while pneumonia and lung cancer are still often confused because their radiographic patterns look alike — an honest finding that shapes the next round of research.',
      },
    ],
    role: {
      id: 'Peneliti utama (proyek tim), di bawah bimbingan Prof. Eisuke Hanada, Saga University',
      en: 'Lead researcher (team project), supervised by Prof. Eisuke Hanada, Saga University',
    },
    stack: ['Python', 'DenseNet121', 'Grad-CAM', 'Transfer learning', 'NIH ChestX-ray14'],
    metrics: [
      { label: 'F1 · Normal', value: 92.66, suffix: '%' },
      { label: 'Precision · Normal', value: 95.49, suffix: '%' },
      { label: 'Overall accuracy', value: 62.25, suffix: '%' },
      { label: 'Test images', value: 1200, max: 1200 },
    ],
    cover: 'img/lung-metrics.webp',
    gallery: [
      { src: 'img/lung-metrics.webp', cap: { id: 'Metrik per kelas', en: 'Per-class metrics' } },
      { src: 'img/lung-cm.webp', cap: { id: 'Confusion matrix', en: 'Confusion matrix' } },
    ],
    repo: 'https://github.com/Gervik002/Machine-Learning-Medical-Lungs-Disease-Detector',
    badge: { id: 'IEICE 2026', en: 'IEICE 2026' },
    matrix: true,
  },
  {
    slug: 'landslide',
    year: '2026',
    title: {
      id: 'Two-Stream Cross-Attention untuk Kerentanan Longsor',
      en: 'Two-Stream Cross-Attention for Landslide Vulnerability',
    },
    kicker: { id: 'Skripsi · Geospasial', en: 'Thesis · Geospatial' },
    summary: {
      id: 'Arsitektur deep learning baru yang memisahkan topografi dan iklim ke dua aliran yang saling "memperhatikan" — studi kasus Kota Manado.',
      en: 'A new deep learning architecture that splits terrain and climate into two streams that attend to each other — a case study of Manado.',
    },
    body: [
      {
        id: 'Manado rawan longsor saat hujan ekstrem. Alih-alih mencampur semua faktor ke satu vektor, model ini memisahkan 11 parameter lingkungan ke dua aliran: topografi yang statis (elevasi, kemiringan, aspek, kelengkungan, jarak sungai & jalan) dan iklim-vegetasi yang dinamis (curah hujan, tutupan lahan, NDVI).',
        en: 'Manado is prone to landslides during extreme rainfall. Instead of mixing every factor into one vector, this model splits 11 environmental parameters into two streams: static terrain (elevation, slope, aspect, curvature, distance to rivers & roads) and dynamic climate-vegetation (rainfall, land cover, NDVI).',
      },
      {
        id: 'Bidirectional cross-attention memodelkan interaksi keduanya secara eksplisit, dan heatmap attention-nya bisa dibaca: misalnya, kemiringan lereng paling "memperhatikan" tutupan lahan. Data curah hujan, tutupan lahan, dan NDVI dicocokkan dengan tahun kejadian tiap titik (time-matching), diekstrak lewat Google Earth Engine dari NASA GLC, BNPB, dan BPBD Manado.',
        en: 'Bidirectional cross-attention models their interaction explicitly, and the attention heatmaps are readable: slope, for example, attends most to land cover. Rainfall, land cover and NDVI are matched to each event’s year (time-matching), extracted through Google Earth Engine from NASA GLC, BNPB and BPBD Manado records.',
      },
    ],
    role: { id: 'Dikerjakan sendiri — data, model, evaluasi', en: 'Solo — data pipeline, model, evaluation' },
    stack: ['PyTorch', 'Google Earth Engine', 'Cross-attention', 'scikit-learn', 'Folium'],
    metrics: [
      { label: 'AUC-ROC', value: 0.8934, max: 1 },
      { label: 'Accuracy', value: 81.48, suffix: '%' },
      { label: 'Precision', value: 83.87, suffix: '%' },
      { label: 'F1-score', value: 80.62, suffix: '%' },
    ],
    cover: 'img/ls-attention.webp',
    gallery: [
      { src: 'img/ls-attention.webp', cap: { id: 'Heatmap cross-attention antar-aliran', en: 'Cross-attention heatmap between streams' } },
      { src: 'img/ls-manado.webp', cap: { id: 'Sebaran titik longsor historis, Manado', en: 'Historical landslide points, Manado' } },
      { src: 'img/ls-roi.webp', cap: { id: 'Wilayah studi regional Asia Tenggara', en: 'Southeast Asia regional study area' } },
      { src: 'img/ls-roc.webp', cap: { id: 'Kurva ROC 5-fold', en: '5-fold ROC curves' } },
    ],
    repo: 'https://github.com/Gervik002/Two-Stream-Cross-Attention-Architecture-For-Landslide-Vulnerability-Detection-in-Southeast-Asia-',
    badge: { id: 'Skripsi', en: 'Thesis' },
  },
  {
    slug: 'gallstone',
    year: '2026',
    title: { id: 'Prediksi Awal Gallstone dengan ANN', en: 'Early Gallstone Prediction with an ANN' },
    kicker: { id: 'Neural network dari nol', en: 'Neural network from scratch' },
    summary: {
      id: 'Jaringan saraf tiruan yang ditulis dengan Python murni — tanpa TensorFlow atau scikit-learn — untuk memprediksi risiko batu empedu dari 38 parameter klinis.',
      en: 'An artificial neural network written in pure Python — no TensorFlow or scikit-learn — predicting gallstone risk from 38 clinical parameters.',
    },
    body: [
      {
        id: 'Forward pass, backpropagation, inisialisasi He, dan binary cross-entropy diimplementasikan manual. Data 319 pasien mencakup demografi, komposisi tubuh (bioimpedansi), dan hasil laboratorium.',
        en: 'Forward pass, backpropagation, He initialisation and binary cross-entropy are all implemented by hand. The 319-patient dataset covers demographics, body composition (bioimpedance) and lab results.',
      },
      {
        id: 'Epoch terbaik dipilih otomatis dari rentang 50–100 berdasarkan akurasi validasi, dan aplikasi desktop Tkinter memungkinkan pengguna memuat pasien acak lalu melihat prediksinya.',
        en: 'The best epoch is chosen automatically from the 50–100 range by validation accuracy, and a Tkinter desktop app lets users load a random patient and see the prediction.',
      },
    ],
    role: { id: 'Tugas kuliah, proyek tim', en: 'Course project, team' },
    stack: ['Python', 'NumPy-free ANN', 'Tkinter', 'Min-max scaling'],
    metrics: [
      { label: 'Clinical features', value: 38, max: 38 },
      { label: 'Patients', value: 319, max: 319 },
    ],
    cover: 'img/gallstone.svg',
    gallery: [{ src: 'img/gallstone.svg', cap: { id: 'Arsitektur 38 → 16 → 8 → 1', en: '38 → 16 → 8 → 1 architecture' } }],
    repo: 'https://github.com/gleey/Prediksi-awal-gallstones',
  },
  {
    slug: 'ar',
    year: '2026',
    title: { id: 'SDGs AR Explorer', en: 'SDGs AR Explorer' },
    kicker: { id: 'Augmented reality · Unity', en: 'Augmented reality · Unity' },
    summary: {
      id: 'Aplikasi AR berbasis marker: arahkan webcam ke salah satu dari 10 marker SDG dan model 3D-nya muncul lengkap dengan penjelasan.',
      en: 'A marker-based AR app: point a webcam at one of 10 SDG markers and its 3D model appears with an explanation.',
    },
    body: [
      {
        id: 'Sepuluh diorama SDG dimodelkan di Blender melalui tahap blockout → modeling → material, lalu dirakit di Unity 2022.3 menjadi aplikasi Windows dengan galeri 3D, mode demo tanpa kamera, dan tombol foto.',
        en: 'Ten SDG dioramas were modelled in Blender through blockout → modelling → material passes, then assembled in Unity 2022.3 into a Windows app with a 3D gallery, a camera-free demo mode and a photo button.',
      },
    ],
    role: { id: 'Tugas MK AR/VR — modeling 3D & pengembangan Unity', en: 'AR/VR course — 3D modelling & Unity development' },
    stack: ['Unity 2022.3', 'Blender 4', 'C#', 'Marker tracking'],
    metrics: [
      { label: 'SDG models', value: 10, max: 10 },
      { label: 'Build passes / model', value: 4, max: 4 },
    ],
    cover: 'img/ar-gallery.webp',
    gallery: [
      { src: 'img/ar-gallery.webp', cap: { id: 'Galeri model 3D di aplikasi', en: 'In-app 3D model gallery' } },
      { src: 'img/ar-render.webp', cap: { id: 'Render final SDG 7 di Blender', en: 'Final SDG 7 render in Blender' } },
      { src: 'img/ar-menu.webp', cap: { id: 'Menu utama', en: 'Main menu' } },
    ],
    repo: 'https://github.com/Gervik002/TUGAS_ARVR',
  },
  {
    slug: 'opensdg',
    year: '2024',
    title: { id: 'Open SDG — eksplorasi platform data', en: 'Open SDG — data platform exploration' },
    kicker: { id: 'Open source · Data terbuka', en: 'Open source · Open data' },
    summary: {
      id: 'Fork platform Open SDG untuk mempelajari cara data indikator Tujuan Pembangunan Berkelanjutan dikumpulkan dan dipublikasikan.',
      en: 'A fork of the Open SDG platform, studying how Sustainable Development Goal indicator data is collected and published.',
    },
    body: [
      {
        id: 'Platform open-source yang dipakai banyak negara untuk melaporkan indikator SDG. Eksplorasi ini menjadi titik awal ketertarikan saya pada SDG yang kemudian berlanjut ke proyek AR.',
        en: 'An open-source platform many countries use to report SDG indicators. This exploration was the starting point of my interest in the SDGs, which later led to the AR project.',
      },
    ],
    role: { id: 'Eksplorasi pribadi', en: 'Personal exploration' },
    stack: ['Jekyll', 'JavaScript', 'Open data'],
    cover: 'img/opensdg.svg',
    gallery: [],
    repo: 'https://github.com/Gervik002/open-sdg',
  },
]

export const places = {
  Manado: { img: 'img/manado.webp', coord: '1.49° N, 124.84° E', cap: { id: 'Teluk Manado & Pulau Manado Tua', en: 'Manado Bay & Manado Tua Island' } },
  Saga: { img: 'img/saga-gate.webp', coord: '33.24° N, 130.29° E', cap: { id: 'Gerbang kampus Honjō, Saga University', en: 'Honjō Campus gate, Saga University' } },
  Fukuoka: { img: 'img/ksu.webp', coord: '33.67° N, 130.44° E', cap: { id: 'Kyushu Sangyo University, Fukuoka', en: 'Kyushu Sangyo University, Fukuoka' } },
} as const

export type Stop = {
  age: string
  place: 'Manado' | 'Saga' | 'Fukuoka'
  title: T
  note: T
  jp?: string
}

export const journey: Stop[] = [
  { age: '3', place: 'Manado', title: { id: 'TK Santa Theresia', en: 'Santa Theresia Kindergarten' }, note: { id: 'Awal dari semuanya.', en: 'Where it starts.' } },
  { age: '5–6', place: 'Saga', title: { id: 'Honjō Yōchien', en: 'Honjō Kindergarten' }, jp: '本庄幼稚園', note: { id: 'Pindah ke Jepang. Sempat masuk SD kelas 1 di Manado, tapi di Jepang kembali ke TK karena belum cukup umur.', en: 'Moved to Japan. I had started grade 1 in Manado, but went back to kindergarten in Japan — too young for school there.' } },
  { age: '6', place: 'Saga', title: { id: 'Honjō Shōgakkō, kelas 1', en: 'Honjō Elementary, grade 1' }, jp: '本庄小学校', note: { id: 'Bahasa Jepang menjadi bahasa sehari-hari.', en: 'Japanese becomes an everyday language.' } },
  { age: '8–11', place: 'Manado', title: { id: 'SD Santa Theresia, langsung kelas 3', en: 'Santa Theresia Primary, straight into grade 3' }, note: { id: 'Saya tidak pernah merasakan kelas 2 SD.', en: 'I never had a second grade.' } },
  { age: '12–17', place: 'Manado', title: { id: 'SMP & SMA Eben Haezar', en: 'Eben Haezar Junior & Senior High' }, note: { id: 'Enam tahun di sekolah yang sama.', en: 'Six years at the same school.' } },
  { age: 'S1', place: 'Manado', title: { id: 'Universitas Sam Ratulangi', en: 'Sam Ratulangi University' }, note: { id: 'Mulai serius di machine learning dan pengolahan citra.', en: 'Getting serious about machine learning and image processing.' } },
  { age: '2025–26', place: 'Saga', title: { id: 'Saga University — pertukaran 6 bulan', en: 'Saga University — 6-month exchange' }, jp: '佐賀大学', note: { id: 'Program SPACE-SE-B, Fakultas Sains & Teknik, lab Prof. Eisuke Hanada. Kampusnya di Honjō — lingkungan yang sama dengan TK dan SD saya dulu.', en: 'SPACE-SE-B programme, Faculty of Science & Engineering, Prof. Eisuke Hanada’s lab. The campus is in Honjō — the same neighbourhood as my old kindergarten and school.' } },
  { age: 'Mar 2026', place: 'Fukuoka', title: { id: 'IEICE General Conference', en: 'IEICE General Conference' }, jp: '電子情報通信学会', note: { id: 'Presentasi poster riset paru di Kyushu Sangyo University.', en: 'Poster presentation of the lung research at Kyushu Sangyo University.' } },
]

export type Note = { kind: T; date: string; title: T; body: T; img?: string; link?: string; jp?: string }

export const notes: Note[] = [
  {
    kind: { id: 'Konferensi', en: 'Conference' },
    date: '11.03.2026',
    title: { id: 'IEICE General Conference 2026 — sesi poster TPO-1-146', en: 'IEICE General Conference 2026 — poster TPO-1-146' },
    body: {
      id: '“A Deep Learning–Based Approach for Preliminary Lung Disease Screening from Chest X-Ray Images”, bersama Prof. Eisuke Hanada. Junior & Student Poster Session, Kyushu Sangyo University, Fukuoka.',
      en: '“A Deep Learning–Based Approach for Preliminary Lung Disease Screening from Chest X-Ray Images”, with Prof. Eisuke Hanada. Junior & Student Poster Session, Kyushu Sangyo University, Fukuoka.',
    },
    img: 'img/ieice-program.webp',
    jp: '総合大会',
  },
  {
    kind: { id: 'Publikasi', en: 'Publication' },
    date: '2026',
    title: { id: 'Kohesi: Jurnal Sains dan Teknologi, Vol. 11 No. 6', en: 'Kohesi: Journal of Science and Technology, Vol. 11 No. 6' },
    body: {
      id: '“Analisis Perbandingan Format JPEG, PNG, dan WebP terhadap Kualitas dan Ukuran Citra Digital” — penulis pertama, bersama S. R. A. Sompie, W. F. Zalmi, dan A. Yusupa.',
      en: '“A Comparative Analysis of JPEG, PNG and WebP Formats on Digital Image Quality and Size” — first author, with S. R. A. Sompie, W. F. Zalmi and A. Yusupa.',
    },
    link: 'https://cibangsa.institute/index.php/kohesi/article/view/809',
  },
  {
    kind: { id: 'Kerja paruh waktu', en: 'Part-time work' },
    date: '2025–26',
    title: { id: 'Nayuta no Mori Hospital, Saga', en: 'Nayuta no Mori Hospital, Saga' },
    body: {
      id: 'Staf kebersihan di rumah sakit Honjō-machi untuk membiayai kebutuhan selama pertukaran — sekaligus melihat langsung keseharian fasilitas kesehatan Jepang.',
      en: 'Cleaning staff at a hospital in Honjō-machi to cover living costs during the exchange — and a first-hand look at daily life inside a Japanese healthcare facility.',
    },
    link: 'https://www.google.com/maps/search/?api=1&query=%E3%81%AA%E3%82%86%E3%81%9F%E3%81%AE%E6%A3%AE%E7%97%85%E9%99%A2+%E4%BD%90%E8%B3%80',
    jp: 'なゆたの森病院',
  },
  {
    kind: { id: 'Relawan', en: 'Volunteer' },
    date: '18.10.2025',
    title: { id: 'Ohori Tōrō Matsuri, Saga', en: 'Ohori Lantern Festival, Saga' },
    body: {
      id: 'Bersertifikat dari Akamatsu Machizukuri Council: memasang dan menyalakan lentera, menata area festival, dan membongkar kembali setelah acara.',
      en: 'Certified by the Akamatsu Machizukuri Council: setting up and lighting lanterns, preparing the venue, and clearing it after the event.',
    },
    img: 'img/volunteer.webp',
    jp: 'おほり灯ろうまつり',
  },
  {
    kind: { id: 'Sertifikasi', en: 'Certification' },
    date: '2025',
    title: { id: 'IELTS — band 5.5', en: 'IELTS — band 5.5' },
    body: { id: 'Bahasa Inggris akademik.', en: 'Academic English.' },
  },
]

export const skills = [
  { group: { id: 'Machine learning', en: 'Machine learning' }, items: ['Python', 'PyTorch', 'CNN / DenseNet', 'Attention & Transformers', 'Grad-CAM', 'scikit-learn', 'Neural nets from scratch'] },
  { group: { id: 'Data & geospasial', en: 'Data & geospatial' }, items: ['Google Earth Engine', 'Pandas', 'Matplotlib', 'Folium', 'Image processing'] },
  { group: { id: '3D & interaktif', en: '3D & interactive' }, items: ['Unity', 'Blender', 'C#', 'AR marker tracking'] },
  { group: { id: 'Soft skill', en: 'Soft skills' }, items: ['Cepat beradaptasi / Adaptable', 'Lintas budaya / Cross-cultural', 'Komunikasi riset / Research communication'] },
]

export const langs = [
  { name: { id: 'Indonesia', en: 'Indonesian' }, level: { id: 'Bahasa ibu', en: 'Native' }, v: 1 },
  { name: { id: 'Jepang', en: 'Japanese' }, level: { id: 'Setara penutur asli', en: 'Native-like' }, v: 0.95, jp: '日本語' },
  { name: { id: 'Inggris', en: 'English' }, level: { id: 'Profesional · IELTS 5.5', en: 'Professional · IELTS 5.5' }, v: 0.7 },
]

export const credits = [
  { what: 'Saga University Honjō Campus front gate', who: 'Pekachu', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Saga_University_Honj%C5%8D_Campus_front_gate.JPG' },
  { what: 'Manado Bay, Manado Tua Island sunrise', who: 'Sakurai Midori', lic: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Manado_Bay_Manado_Tua_Island_sunrise.JPG' },
  { what: 'Kyushu Sangyo University', who: 'そらみみ', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Kyushu_Sangyo_University_20170206.jpg' },
]
