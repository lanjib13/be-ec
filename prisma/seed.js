import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

try {
  await prisma.aboutOrganisasi.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      tagline:
        'Entrepreneurs Club adalah ruang bagi anak muda untuk belajar, berkarya, dan bertumbuh bersama. Dari ide sederhana menjadi bisnis nyata, kami membangun mental wirausaha, jejaring kuat, dan dampak berkelanjutan.',
      visi: 'Menjadi komunitas kewirausahaan mahasiswa unggul, berdaya saing, berintegritas, dan inovatif yang mampu melahirkan wirausahawan muda berkarakter serta berkontribusi nyata bagi perekonomian masyarakat.',
      deskripsi_singkat:
        'Entrepreneurs Club (EC) adalah organisasi kemahasiswaan berbasis minat dan bakat kewirausahaan di Universitas Nahdlatul Ulama Yogyakarta yang menjembatani ide bisnis mahasiswa menuju eksekusi nyata.',
      wa_katalog_default: '6283824695561',
    },
  });

  if ((await prisma.aboutMisi.count()) === 0) {
    await prisma.aboutMisi.createMany({
      data: [
        { about_id: 1, teks_misi: 'Menumbuhkan pola pikir dan minat berwirausaha di kalangan mahasiswa UNU Yogyakarta.', urutan: 1 },
        { about_id: 1, teks_misi: 'Menyelenggarakan pelatihan, workshop, dan mentoring bisnis secara aplikatif dan berkala.', urutan: 2 },
        { about_id: 1, teks_misi: 'Mengembangkan unit usaha mahasiswa yang berkelanjutan melalui konsinyasi, café, dan layanan kreatif.', urutan: 3 },
        { about_id: 1, teks_misi: 'Membangun jejaring kemitraan strategis dengan institusi, inkubator, UMKM, dan industri.', urutan: 4 },
      ],
    });
  }

  if ((await prisma.aboutOutput.count()) === 0) {
    await prisma.aboutOutput.createMany({
      data: [
        {
          judul: 'Inisiasi Komunitas & Etalase Konsinyasi',
          deskripsi: 'Memulai ruang diskusi wirausaha mahasiswa serta etalase konsinyasi produk mahasiswa di lingkungan kampus.',
          gambar_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
          tahun: 2024,
          urutan: 1,
        },
        {
          judul: 'Peluncuran Sky Garden Bites Café',
          deskripsi: 'Laboratorium praktik bisnis F&B mahasiswa UNU Yogyakarta yang melayani civitas akademika dan umum.',
          gambar_url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80',
          tahun: 2025,
          urutan: 2,
        },
        {
          judul: 'Kolaborasi Podcast Wirausaha BAZNAS DIY',
          deskripsi: 'Produksi program podcast kewirausahaan dan pemberdayaan ekonomi umat bersama BAZNAS DIY.',
          gambar_url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80',
          tahun: 2026,
          urutan: 3,
        },
      ],
    });
  }

  if ((await prisma.aboutJourney.count()) === 0) {
    await prisma.aboutJourney.createMany({
      data: [
        {
          tahun: '2023 - 2024',
          judul: 'Inisiasi Komunitas & Ruang Diskusi',
          deskripsi: 'Lahirnya gerakan wirausaha mahasiswa UNU Yogyakarta yang berhimpun untuk mendiskusikan peluang bisnis kampus dan mentoring awal.',
          urutan: 1,
        },
        {
          tahun: '2024 - 2025',
          judul: 'Peluncuran Unit Bisnis & Konsinyasi',
          deskripsi: 'Realisasi unit operasional konsinyasi bersama Koperasi Mahasiswa, produksi merchandise resmi kampus, dan konveksi busana.',
          urutan: 2,
        },
        {
          tahun: '2025 - 2026',
          judul: 'Ekspansi Kolaborasi & Sky Garden Café',
          deskripsi: 'Pengembangan proyek F&B Sky Garden Bites Café, kolaborasi podcast wirausaha bersama BAZNAS DIY, serta proyek EO Kids-Playdate.',
          urutan: 3,
        },
      ],
    });
  }

  if ((await prisma.statistik.count()) === 0) {
    await prisma.statistik.createMany({
      data: [
        { label: 'Anggota Aktif', nilai_angka: 40, suffix: '+', keterangan_bulan: 'Periode 2026', urutan: 1 },
        { label: 'Program Unggulan', nilai_angka: 6, keterangan_bulan: 'Periode 2026', urutan: 2 },
        { label: 'Kegiatan & Workshop', nilai_angka: 15, suffix: '+', keterangan_bulan: 'Periode 2026', urutan: 3 },
        { label: 'Mitra Kolaboratif', nilai_angka: 10, suffix: '+', keterangan_bulan: 'Periode 2026', urutan: 4 },
      ],
    });
  }

  const programs = [
    {
      nama: 'Konsinyasi & KOPMA UNU Mart',
      slug: 'konsinyasi-kopma-unu-mart',
      kategori: 'Bisnis & Retail',
      deskripsi: 'Pengelolaan etalase produk makanan, minuman, dan kebutuhan mahasiswa melalui sistem konsinyasi transparan bersama KOPMA UNU Yogyakarta.',
      foto_cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      status_aktif: true,
    },
    {
      nama: 'Digital Marketing & Content Lab',
      slug: 'digital-marketing-content-lab',
      kategori: 'Digital Marketing',
      deskripsi: 'Pelatihan strategi pemasaran digital, manajemen media sosial, copywriting, dan produksi konten kreatif untuk UMKM serta unit usaha mahasiswa.',
      foto_cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      status_aktif: true,
    },
    {
      nama: 'Sky Garden Bites Café',
      slug: 'sky-garden-bites-cafe',
      kategori: 'F&B & Café',
      deskripsi: 'Unit usaha kuliner dan kedai kopi kampus sebagai laboratorium praktik manajemen F&B, barista, dan pelayanan pelanggan bagi anggota EC.',
      foto_cover: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      status_aktif: true,
    },
    {
      nama: 'Event Organizer & Kids-Playdate',
      slug: 'event-organizer-kids-playdate',
      kategori: 'Event Organizer',
      deskripsi: 'Layanan perencanaan dan eksekusi acara kreatif kampus, seminar kewirausahaan, hingga program edutainment anak Kids-Playdate.',
      foto_cover: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      status_aktif: true,
    },
    {
      nama: 'Merchandise Resmi EC UNU',
      slug: 'merchandise-resmi-ec-unu',
      kategori: 'Industri Kreatif',
      deskripsi: 'Desain dan penjualan merchandise resmi kampus serta komunitas wirausaha seperti hoodie, totebag, tumbler, dan aksesoris mahasiswa.',
      foto_cover: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      status_aktif: true,
    },
    {
      nama: 'Konveksi & Produksi Busana',
      slug: 'konveksi-produksi-busana',
      kategori: 'Manufaktur & Kreatif',
      deskripsi: 'Layanan pengadaan seragam organisasi, jaket angkatan, kemeja PDH/PDL, dan kaos acara dengan standar jahit dan sablon berkualitas.',
      foto_cover: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      status_aktif: true,
    },
  ];

  for (const prog of programs) {
    await prisma.program.upsert({
      where: { slug: prog.slug },
      update: {},
      create: prog,
    });
  }

  const events = [
    {
      judul: 'Entrepreneurship Talk: Membangun Bisnis dari Kampus',
      slug: 'entrepreneurship-talk-2026',
      deskripsi: 'Seminar inspiratif bersama praktisi bisnis dan alumni wirausaha untuk membedah langkah praktis memulai usaha mahasiswa dengan modal terukur.',
      foto_cover: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
      tanggal_mulai: new Date('2027-01-18T02:00:00.000Z'),
      tanggal_selesai: new Date('2027-01-18T05:00:00.000Z'),
      batas_daftar: new Date('2027-01-17T16:59:59.000Z'),
      kuota: 120,
      status_aktif: true,
    },
    {
      judul: 'Workshop Digital Marketing & Konten Kreatif UMKM',
      slug: 'workshop-digital-marketing-umkm',
      deskripsi: 'Pelatihan intensif strategi konten TikTok, Instagram Reels, dan optimasi katalog WhatsApp Business untuk meningkatkan penjualan produk.',
      foto_cover: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
      tanggal_mulai: new Date('2027-02-05T02:00:00.000Z'),
      tanggal_selesai: new Date('2027-02-05T06:00:00.000Z'),
      batas_daftar: new Date('2027-02-04T16:59:59.000Z'),
      kuota: 80,
      status_aktif: true,
    },
    {
      judul: 'UNU Business Plan Competition 2027',
      slug: 'unu-business-plan-competition',
      deskripsi: 'Kompetisi ide bisnis dan pitching tingkat universitas untuk menjaring inovasi usaha mahasiswa yang siap diinkubasi bersama Entrepreneurs Club.',
      foto_cover: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=900&q=80',
      tanggal_mulai: new Date('2027-03-10T01:30:00.000Z'),
      tanggal_selesai: new Date('2027-03-10T08:00:00.000Z'),
      batas_daftar: new Date('2027-03-08T16:59:59.000Z'),
      kuota: 50,
      status_aktif: true,
    },
    {
      judul: 'Entrepreneur Gathering & Networking Night',
      slug: 'ec-entrepreneur-gathering',
      deskripsi: 'Malam keakraban, sharing session antar-founder mahasiswa, dan temu mitra kolaboratif di Sky Garden Café UNU Yogyakarta.',
      foto_cover: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80',
      tanggal_mulai: new Date('2027-04-02T11:00:00.000Z'),
      tanggal_selesai: new Date('2027-04-02T14:00:00.000Z'),
      batas_daftar: new Date('2027-04-01T16:59:59.000Z'),
      kuota: 100,
      status_aktif: true,
    },
  ];

  for (const ev of events) {
    await prisma.event.upsert({
      where: { slug: ev.slug },
      update: {},
      create: ev,
    });
  }

  const products = [
    {
      nama: 'Hoodie Resmi EC UNU Yogyakarta',
      slug: 'hoodie-resmi-ec-unu',
      deskripsi: 'Hoodie fleece katun premium edisi resmi Entrepreneurs Club UNU Yogyakarta dengan bordir logo eksklusif.',
      harga: 165000,
      kategori: 'Merchandise',
      foto_cover: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      no_whatsapp: '083824695561',
      status_stok: 'tersedia',
      unggulan: true,
      status_tampil: true,
      urutan: 1,
    },
    {
      nama: 'Tumbler Stainless EC Eco-Friendly',
      slug: 'tumbler-stainless-ec',
      deskripsi: 'Tumbler tahan panas/dingin 500ml berbahan stainless steel dengan grafir laser Entrepreneurs Club.',
      harga: 85000,
      kategori: 'Merchandise',
      foto_cover: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      no_whatsapp: '083824695561',
      status_stok: 'tersedia',
      unggulan: true,
      status_tampil: true,
      urutan: 2,
    },
    {
      nama: 'Kopi Susu Gula Aren Sky Garden',
      slug: 'kopi-susu-sky-garden',
      deskripsi: 'Racikan kopi espresso house blend dengan susu segar dan gula aren pilihan dari Sky Garden Bites Café.',
      harga: 18000,
      kategori: 'Sky Garden',
      foto_cover: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      no_whatsapp: '083824695561',
      status_stok: 'tersedia',
      unggulan: true,
      status_tampil: true,
      urutan: 3,
    },
    {
      nama: 'Paket Seragam PDH / PDL Konveksi EC',
      slug: 'paket-seragam-pdh-konveksi-ec',
      deskripsi: 'Layanan produksi kemeja PDH, PDL, dan jaket organisasi kampus dengan bahan American Drill berkualitas.',
      harga: 135000,
      kategori: 'Konveksi',
      foto_cover: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
      galeri: [],
      no_whatsapp: '083824695561',
      status_stok: 'tersedia',
      unggulan: false,
      status_tampil: true,
      urutan: 4,
    },
  ];

  for (const prod of products) {
    await prisma.produk.upsert({
      where: { slug: prod.slug },
      update: {},
      create: prod,
    });
  }

  const newsList = [
    {
      judul: 'Entrepreneurs Club UNU Yogyakarta Gelar Podcast Wirausaha Bersama BAZNAS DIY',
      slug: 'kolaborasi-podcast-ec-baznas-diy',
      konten:
        'Entrepreneurs Club Universitas Nahdlatul Ulama Yogyakarta resmi berkolaborasi dengan BAZNAS DIY dalam penyelenggaraan program Podcast Wirausaha Muda. Program ini mengupas strategi kemandirian ekonomi mahasiswa, pengelolaan usaha mikro berbasis nilai etika, serta peluang pendampingan UMKM kampus.',
      gambar_sampul: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80',
      kategori: 'Kolaborasi',
      status: 'published',
      published_at: new Date('2026-11-15T08:00:00.000Z'),
    },
    {
      judul: 'Sky Garden Bites Café Resmi Beroperasi sebagai Laboratorium Bisnis Mahasiswa',
      slug: 'peluncuran-sky-garden-bites-cafe',
      konten:
        'Unit usaha kuliner Sky Garden Bites Café kini resmi menjadi ruang praktik langsung bagi anggota Entrepreneurs Club. Mahasiswa terlibat penuh mulai dari manajemen stok, racikan menu kopi dan kudapan, pemasaran digital, hingga pencatatan keuangan harian.',
      gambar_sampul: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80',
      kategori: 'Program',
      status: 'published',
      published_at: new Date('2026-11-22T09:00:00.000Z'),
    },
    {
      judul: '5 Langkah Memulai Bisnis Konsinyasi Produk di Lingkungan Kampus',
      slug: 'tips-memulai-bisnis-konsinyasi-kampus',
      konten:
        'Sistem konsinyasi menjadi pintu masuk paling aman bagi mahasiswa yang ingin belajar berjualan tanpa risiko modal besar. Mulai dari riset selera teman sebaya, penentuan margin yang sehat, pengemasan higienis, hingga evaluasi penjualan mingguan bersama etalase KOPMA UNU Mart.',
      gambar_sampul: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80',
      kategori: 'Kegiatan',
      status: 'published',
      published_at: new Date('2026-12-01T10:00:00.000Z'),
    },
  ];

  for (const item of newsList) {
    await prisma.berita.upsert({
      where: { slug: item.slug },
      update: {},
      create: item,
    });
  }

  if ((await prisma.achievement.count()) === 0) {
    await prisma.achievement.createMany({
      data: [
        {
          tipe: 'prestasi',
          judul: 'Finalis Nasional Kompetisi Kewirausahaan Mahasiswa',
          deskripsi: 'Tim delegasi Entrepreneurs Club UNU Yogyakarta berhasil menembus babak final nasional dengan inovasi produk pangan fungsional berbasis lokal.',
          tahun: 2025,
          gambar: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=900&q=80',
          nama_anggota: 'Tim Delegasi EC UNU',
        },
        {
          tipe: 'karya',
          judul: 'Operasional Mandiri Sky Garden Bites Café',
          deskripsi: 'Berhasil merancang dan mengoperasikan unit bisnis F&B kampus yang dikelola sepenuhnya oleh mahasiswa lintas fakultas.',
          tahun: 2025,
          gambar: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
          nama_anggota: 'Divisi Business Development EC',
        },
        {
          tipe: 'karya',
          judul: 'Produksi 500+ Merchandise & Seragam Organisasi Kampus',
          deskripsi: 'Lini konveksi dan merchandise EC telah melayani pengadaan seragam PDH, jaket, dan merchandise resmi untuk berbagai himpunan mahasiswa.',
          tahun: 2026,
          gambar: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80',
          nama_anggota: 'Unit Konveksi & Kreatif EC',
        },
      ],
    });
  }

  if ((await prisma.mitra.count()) === 0) {
    await prisma.mitra.createMany({
      data: [
        {
          nama_mitra: 'BAZNAS DIY',
          logo_url: 'https://placehold.co/240x100/043e2e/ffffff?text=BAZNAS+DIY',
          website_url: 'https://baznas.jogjaprov.go.id',
          tier: 'Mitra Strategis',
          status_tampil: true,
        },
        {
          nama_mitra: 'KOPMA UNU Yogyakarta',
          logo_url: 'https://placehold.co/240x100/059669/ffffff?text=KOPMA+UNU',
          tier: 'Mitra Retail',
          status_tampil: true,
        },
        {
          nama_mitra: 'Sky Garden Café',
          logo_url: 'https://placehold.co/240x100/ea580c/ffffff?text=SKY+GARDEN',
          tier: 'Mitra F&B',
          status_tampil: true,
        },
        {
          nama_mitra: 'Teh Botol Sosro',
          logo_url: 'https://placehold.co/240x100/dc2626/ffffff?text=SOSRO',
          tier: 'Mitra Konsinyasi',
          status_tampil: true,
        },
      ],
    });
  }

  if ((await prisma.rekrutmenPeriode.count()) === 0) {
    await prisma.rekrutmenPeriode.create({
      data: {
        judul: 'Open Recruitment Batch 2026',
        deskripsi: 'Pendaftaran anggota baru Entrepreneurs Club UNU Yogyakarta untuk periode kepengurusan dan inkubasi bisnis tahun 2026.',
        tanggal_buka: new Date('2026-01-01T00:00:00.000Z'),
        tanggal_tutup: new Date('2027-12-31T23:59:59.000Z'),
        status: 'dibuka',
        syarat_umum: [
          'Mahasiswa aktif UNU Yogyakarta semua program studi',
          'Memiliki minat dan komitmen belajar kewirausahaan',
          'Bersedia mengikuti proses wawancara dan onboarding',
        ],
        tahapan_seleksi: [
          { nama: 'Registrasi Online', tanggal: '2026', keterangan: 'Pengisian formulir online' },
          { nama: 'Wawancara Santai', tanggal: '2026', keterangan: 'Diskusi minat dan divisi' },
          { nama: 'Onboarding Anggota', tanggal: '2026', keterangan: 'Penyambutan anggota baru' },
        ],
        kontak_panitia: { whatsapp: '083824695561' },
        posisi: {
          create: [
            {
              nama_posisi: 'Business Development & Enterprises',
              deskripsi_tugas: 'Mengelola operasional unit bisnis konsinyasi, etalase KOPMA, dan Sky Garden Café.',
              syarat_khusus: 'Tertarik pada manajemen operasional bisnis dan penjualan.',
              status_buka: true,
            },
            {
              nama_posisi: 'Creative, Media & Production',
              deskripsi_tugas: 'Membuat desain konten, dokumentasi foto/video, podcast, dan kurasi merchandise.',
              syarat_khusus: 'Memiliki minat pada desain grafis, foto/video, atau media sosial.',
              status_buka: true,
            },
            {
              nama_posisi: 'Event Organizer & Operations',
              deskripsi_tugas: 'Merancang dan mengeksekusi workshop, seminar bisnis, gathering, dan Kids-Playdate.',
              syarat_khusus: 'Komunikatif dan senang mengelola acara.',
              status_buka: true,
            },
            {
              nama_posisi: 'Public Relations & Partnership',
              deskripsi_tugas: 'Membangun relasi eksternal dengan UMKM, sponsor, lembaga mitra, dan media.',
              syarat_khusus: 'Memiliki kemampuan komunikasi dan negosiasi yang baik.',
              status_buka: true,
            },
          ],
        },
      },
    });
  }

  console.log('Seed completed successfully.');
} finally {
  await prisma.$disconnect();
}
