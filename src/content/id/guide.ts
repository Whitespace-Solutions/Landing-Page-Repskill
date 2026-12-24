/**
 * Terjemahan `src/content/guide.ts`: panduan, bagian, dan alamat artikelnya sama. Nama menu dan tombol di dalam
 * `**tebal**` mengikuti aplikasi saat bahasanya Indonesia.
 */
import { contactEmail } from "@/config/site";
import { buildGuide, type Guide } from "../guide";

const guides: Guide[] = [
  {
    id: "admin",
    label: "Panduan Admin",
    audience: "Untuk admin",
    description:
      "Siapkan workspace, atur orang dan perannya, dan jaga pustaka pengetahuan Anda tetap tepercaya.",
    sections: [
      {
        title: "Memulai",
        articles: [
          {
            slug: "create-workspace",
            title: "Buat workspace Anda",
            blocks: [
              {
                type: "p",
                text: "Workspace adalah ruang pribadi perusahaan Anda. Semua isinya, yaitu pengetahuan, role play, dan analisis panggilan, terpisah dari perusahaan lain, dan AI tidak pernah melihat data perusahaan lain.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Terima undangan Anda dan buat kata sandi admin, atau masuk dengan **Google** atau **Microsoft**.",
                  "Beri nama workspace dan pilih bahasa bawaannya, **Bahasa Indonesia** atau Inggris.",
                  "Lengkapi **Profil bisnis**: industri Anda dan aturan yang harus diikuti AI.",
                ],
              },
              {
                type: "callout",
                label: "Tips",
                text: "Masukkan produk, harga, dan kebijakan Anda ke Pustaka Pengetahuan. Setiap jawaban dan role play memakai pengetahuan yang Anda setujui di sana.",
              },
            ],
          },
          {
            slug: "add-users-roles",
            title: "Tambah pengguna dan atur peran",
            blocks: [
              {
                type: "p",
                text: "Anda bisa mengundang orang satu per satu atau sekaligus dari **Admin Workspace → Anggota**, dan memberi setiap orang peran yang menentukan apa yang bisa dilihat dan dilakukannya.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Buka **Admin Workspace** lalu pilih **Anggota**.",
                  "Klik **Undang orang** dan masukkan email kantor mereka, atau buat satu tautan untuk dibagikan ke satu kelompok.",
                  "Pilih peran untuk masing-masing: Karyawan, Kontributor, Manajer Konten, Supervisor, atau Admin.",
                  "Kirim. Orang yang diundang menyiapkan akunnya dan langsung masuk ke workspace.",
                ],
              },
              {
                type: "shot",
                label: "Admin Workspace → Anggota",
                caption: "Undang orang dan atur perannya",
                visual: {
                  type: "checklist",
                  title: "Anggota",
                  meta: "4 orang",
                  items: [
                    { label: "Rina Pratama", meta: "Supervisor · Bergabung", status: "done" },
                    { label: "Dimas Saputra", meta: "Karyawan · Bergabung", status: "done" },
                    { label: "Sari Wulandari", meta: "Manajer Konten · Diundang", status: "now" },
                    { label: "Budi Hartono", meta: "Kontributor · Diundang", status: "todo" },
                  ],
                },
              },
              {
                type: "p",
                text: "Data setiap anggota menunjukkan kapan ia bergabung dan, bila ada, undangan mana yang dipakainya.",
              },
            ],
          },
        ],
      },
      {
        title: "Peran & akses",
        articles: [
          {
            slug: "role-model",
            title: "Pahami pembagian peran",
            blocks: [
              {
                type: "p",
                text: "Akses diatur lewat peran. Semua orang berlatih dan belajar; supervisor juga mengikuti perkembangan timnya; manajer konten bertanggung jawab atas pustaka pengetahuan. Secara bawaan sebuah topik terbuka untuk semua orang, dan Anda bisa membatasinya untuk kelompok atau orang tertentu. Setelah dibatasi, Obrolan tidak pernah memakainya untuk menjawab orang lain, kecuali admin, yang bisa membaca semua topik.",
              },
              {
                type: "steps",
                items: [
                  "**Karyawan** — menjalankan role play, bertanya di Obrolan, mengikuti jalur belajar, dan mengunggah panggilannya sendiri.",
                  "**Kontributor** — semua yang bisa dilakukan karyawan, ditambah mengirim konten untuk disetujui.",
                  "**Manajer Konten** — menambah, meninjau, dan menyetujui pengetahuan, serta menyusun jalur belajar.",
                  "**Supervisor** — semua yang bisa dilakukan karyawan, ditambah melihat penilaian, transkrip, panggilan yang diunggah, dan obrolan Tanya AI dari orang-orang di timnya.",
                  "**Admin** — mengatur anggota, peran, tagihan, dan workspace, serta bisa membuka penilaian, transkrip, panggilan yang diunggah, dan obrolan Tanya AI milik tim.",
                ],
              },
            ],
          },
          {
            slug: "invite-history",
            title: "Bergabung dan undangan",
            blocks: [
              {
                type: "p",
                text: "Workspace Anda tertutup untuk umum. Orang bergabung dengan undangan, atau dengan kode perusahaan dan email kantor setelah Anda mendaftarkan domain email perusahaan.",
              },
              {
                type: "p",
                text: "**Undangan** menampilkan semua undangan dan statusnya: aktif, terpakai, kedaluwarsa, atau dicabut. Buka data seorang anggota untuk melihat kapan ia bergabung, mengubah perannya, atau mencabut aksesnya.",
              },
            ],
          },
        ],
      },
      {
        title: "Konten & pengetahuan",
        articles: [
          {
            slug: "extract-performers",
            title: "Kumpulkan pengetahuan sales terbaik Anda",
            blocks: [
              {
                type: "p",
                text: "Pustaka pengetahuan hanya sebaik apa yang diketahui orang-orang terbaik Anda. **Studio Ekstraksi** menggali pengetahuan itu lewat percakapan, tanpa meminta mereka menulis dokumen.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Buka **Studio Ekstraksi** dan mulai wawancara dengan sales terbaik Anda.",
                  "Biarkan AI bertanya, lewat suara atau teks. AI menggali hal-hal yang sering tidak disadari para ahli.",
                  "Atau masukkan satu folder berisi SOP, naskah, dan presentasi; platform membaca dan memberinya tag.",
                  "Tinjau draf yang sudah diberi tag, lalu kirim untuk disetujui.",
                ],
              },
              {
                type: "shot",
                label: "Studio Ekstraksi",
                caption: "Wawancara AI dan hasil yang sudah diberi tag",
                visual: {
                  type: "chat",
                  title: "Wawancara · Sales terbaik",
                  meta: "Suara",
                  messages: [
                    {
                      side: "left",
                      label: "PEWAWANCARA AI",
                      text: "Saat pembeli bilang harganya kemahalan, apa yang Anda tanyakan lebih dulu?",
                    },
                    {
                      side: "right",
                      label: "SALES TERBAIK",
                      text: "Saya tanya mereka membandingkan kami dengan apa. Biasanya bukan soal harga, tapi soal lingkupnya.",
                    },
                    {
                      side: "left",
                      label: "PEWAWANCARA AI",
                      text: "Bagaimana Anda membawa percakapan kembali ke lingkup itu?",
                    },
                  ],
                  chips: [
                    { text: "Tag: Keberatan harga", tone: "good" },
                    { text: "Siap ditinjau", tone: "next" },
                  ],
                },
              },
            ],
          },
          {
            slug: "approve-content",
            title: "Setujui konten sebelum tayang",
            blocks: [
              {
                type: "p",
                text: "Artikel dan berkas tidak terlihat oleh tim Anda sampai manajer konten menyetujuinya. Dengan begitu Pustaka Pengetahuan tetap tepercaya.",
              },
              {
                type: "steps",
                items: [
                  "Buka **Kelola Konten → Persetujuan Konten** untuk melihat draf yang menunggu.",
                  "Tinjau drafnya, ubah bila perlu, lalu periksa tag dan kategorinya.",
                  "**Setujui & publikasikan** untuk menayangkannya, atau **Kembalikan** dengan catatan.",
                ],
              },
              {
                type: "callout",
                label: "Catatan",
                text: "Konten yang disetujui langsung bisa dipakai untuk menjawab di Obrolan dan menjadi acuan coaching.",
              },
            ],
          },
        ],
      },
      {
        title: "Tim Anda",
        articles: [
          {
            slug: "team-dashboard",
            title: "Ikuti perkembangan tim Anda",
            blocks: [
              {
                type: "p",
                text: "Supervisor dan admin memakai **Dasbor Tim** untuk melihat siapa yang belajar, siapa yang berlatih, dan siapa yang perlu diingatkan.",
              },
              {
                type: "steps",
                items: [
                  "**Tim** — orang yang jalur belajarnya lewat batas waktu atau belum pernah berlatih tampil paling atas. **Ingatkan** mengirim pengingat kepada bawahan Anda sendiri, dan orang yang Anda beri tugas, tentang jalur yang terlambat atau terhenti.",
                  "**Jalur belajar** — perkembangan setiap jalur.",
                  "**Role play** — panggilan latihan yang selesai, masing-masing dibandingkan dengan percobaan sebelumnya.",
                  "**Laporan bulanan** — rangkuman sebulan setiap orang, yang bisa diunduh sebagai PDF.",
                  "**Konten** dan **Kontributor** — apa yang sedang dibaca, dan siapa yang menambah isi pustaka.",
                ],
              },
              {
                type: "callout",
                label: "Siapa melihat apa",
                text: "Supervisor bisa membuka masukan dan transkrip orang-orang di timnya sendiri. Rekaman latihan tetap di tangan sales kecuali perusahaan Anda mengizinkannya didengarkan.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "user",
    label: "Panduan Pengguna",
    audience: "Untuk tim sales",
    description:
      "Siapkan akun, belajar, berlatih dengan role play AI, dan dapatkan coaching dari panggilan nyata Anda.",
    sections: [
      {
        title: "Memulai",
        articles: [
          {
            slug: "set-up-account",
            title: "Siapkan akun Anda",
            blocks: [
              {
                type: "p",
                text: "Anda akan menerima undangan lewat email dari admin. Menyiapkan akun tidak sampai satu menit.",
              },
              {
                type: "steps",
                items: [
                  "Buka email undangannya dan klik tombol untuk menerimanya.",
                  "Buat kata sandi, atau lanjutkan dengan **Google** atau **Microsoft**.",
                  "Pastikan nama Anda benar supaya supervisor mengenali Anda.",
                ],
              },
            ],
          },
          {
            slug: "find-your-way",
            title: "Kenali isi aplikasinya",
            blocks: [
              {
                type: "p",
                text: "Semua yang Anda butuhkan ada di satu workspace, dan setiap bagiannya memakai pengetahuan yang sama dan sudah disetujui.",
              },
              {
                type: "steps",
                items: [
                  "**Obrolan** — ajukan pertanyaan dan lihat dari artikel perusahaan mana jawabannya berasal.",
                  "**Pustaka Pengetahuan** — cari dan baca artikel, dokumen, dan video perusahaan Anda.",
                  "**Jalur Belajar** — ikuti jalur yang ditugaskan kepada Anda.",
                  "**Scenario Studio** — latih panggilan sales langsung dengan AI.",
                  "**Studio Refleksi** — unggah panggilan atau pertemuan nyata dan lihat apa yang perlu diperbaiki dulu.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Belajar",
        articles: [
          {
            slug: "ask-ai-chat",
            title: "Bertanya di Obrolan AI",
            blocks: [
              {
                type: "p",
                text: "Obrolan menjawab dari pengetahuan perusahaan yang sudah disetujui dan menunjukkan asal setiap jawabannya.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Buka **Obrolan** dan bertanyalah dengan kata-kata Anda sendiri, dengan mengetik atau berbicara, dalam Bahasa Indonesia atau Inggris.",
                  "Periksa **sumber** di bawah jawabannya. Persentasenya menunjukkan seberapa cocok setiap sumber dengan pertanyaan Anda.",
                  "Ketuk sebuah sumber untuk melihat isinya tanpa meninggalkan obrolan.",
                  "Ajukan pertanyaan lanjutan. Obrolan mengingat pesan-pesan terakhir dalam percakapan itu.",
                ],
              },
              {
                type: "callout",
                label: "Catatan",
                text: "Jawaban bertanda **Pengetahuan umum** tidak berasal dari pustaka perusahaan Anda. Periksa dulu sebelum menyampaikannya kepada pelanggan.",
              },
            ],
          },
          {
            slug: "follow-learning-path",
            title: "Ikuti jalur belajar",
            blocks: [
              {
                type: "p",
                text: "Jalur belajar adalah kursus singkat yang disusun dari pengetahuan perusahaan Anda: bacaan, video, tes, dan kadang role play yang dinilai.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Buka **Jalur Belajar**. Jalur yang ditugaskan kepada Anda menampilkan batas waktu, berwarna merah bila sudah lewat.",
                  "Buka jalurnya dan lanjutkan dari bagian pertama yang belum selesai.",
                  "Tandai bacaan dan video sebagai selesai supaya terhitung. Tanda gembok menunjukkan apa yang harus diselesaikan dulu.",
                  "Lulus tes atau role play yang dinilai untuk menyelesaikan bagian itu.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Role play",
        articles: [
          {
            slug: "start-roleplay",
            title: "Mulai role play dengan AI",
            blocks: [
              {
                type: "p",
                text: "Dengan role play Anda bisa melatih percakapan sulit secara lisan, menghadapi AI yang berperan sebagai pembeli dan membantah seperti pembeli sungguhan.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Buka **Scenario Studio** dan buat skenario, atau buka skenario yang sudah dibagikan tim Anda.",
                  "Jelaskan situasinya: siapa yang Anda temui, apa yang sudah terjadi, dan apa yang mereka inginkan. AI mengisi langkah lainnya, dan semuanya bisa Anda ubah.",
                  "Pilih **AI jadi pelanggan** untuk berlatih menjual. Tekan **Mulai panggilan** dan bicaralah, dalam Bahasa Indonesia atau Inggris.",
                  "Akhiri panggilan untuk melihat hasilnya: yang perlu diperbaiki dulu, yang perlu dipertahankan, dan di bagian mana dalam panggilan itu terjadi.",
                ],
              },
              {
                type: "shot",
                label: "Scenario Studio",
                caption: "Role play langsung dengan suara",
                visual: {
                  type: "chat",
                  title: "Skenario · Ragu memperpanjang",
                  meta: "Suara · Langsung",
                  messages: [
                    {
                      side: "left",
                      label: "PEMBELI AI",
                      text: "Anggaran kami dipotong tahun ini. Saya belum yakin bisa memperpanjang di tingkat yang sama.",
                    },
                    {
                      side: "right",
                      label: "ANDA",
                      text: "Saya mengerti. Hasil mana dari tahun ini yang paling penting untuk dipertahankan?",
                    },
                    {
                      side: "left",
                      label: "PEMBELI AI",
                      text: "Cepatnya karyawan baru siap bekerja. Itu yang dilihat direktur saya.",
                    },
                  ],
                  chips: [
                    { text: "Menemukan prioritas sebenarnya", tone: "good" },
                    { text: "Coba: kaitkan dengan karyawan baru", tone: "next" },
                  ],
                },
              },
              {
                type: "callout",
                label: "Tukar peran",
                text: "Pilih **AI jadi sales** untuk berperan sebagai pelanggan dan mendengar cara AI menjawab pertanyaan tersulit Anda. Panggilan itu tidak dinilai.",
              },
            ],
          },
        ],
      },
      {
        title: "Panggilan nyata & coaching",
        articles: [
          {
            slug: "analyze-call",
            title: "Analisis panggilan sales nyata",
            blocks: [
              {
                type: "p",
                text: "Unggah rekaman panggilan nyata dan Studio Refleksi memberi Anda coaching dari panggilan itu.",
              },
              { type: "h2", text: "Langkah-langkah" },
              {
                type: "steps",
                items: [
                  "Buka **Studio Refleksi** dan unggah rekaman panggilannya.",
                  "Sebutkan jenis percakapannya dan jawab dua pertanyaan singkat, supaya hasilnya dibaca dalam konteks yang benar.",
                  "Pastikan nama pembicaranya benar saat diminta.",
                  "Tunggu analisisnya. Ketepatan lebih penting daripada kecepatan, jadi prosesnya perlu waktu sebentar.",
                ],
              },
              {
                type: "callout",
                label: "Siapa yang bisa melihat",
                text: "Supervisor dan admin perusahaan bisa membuka panggilan yang Anda unggah, hasilnya, dan obrolan Tanya AI Anda, dan setiap pembukaan tercatat. Catatan pribadi Anda tetap milik Anda. Menghapus sebuah analisis juga menghapus rekamannya, kecuali analisis lain masih memakainya.",
              },
            ],
          },
          {
            slug: "read-reflection",
            title: "Baca hasil refleksi Anda",
            blocks: [
              {
                type: "p",
                text: "Hasilnya menunjukkan apa yang perlu diperbaiki lebih dulu dan momen dalam panggilan yang mendasarinya.",
              },
              {
                type: "steps",
                items: [
                  "**Penilaian Anda** — Sangat Bagus, Bagus, Cukup, atau Perlu Perbaikan, dengan jumlah kriteria yang lulus. Bila sudah ada panggilan sales sebelumnya, terlihat juga apakah Anda naik, tetap, atau turun.",
                  "**Perbaiki dulu** dan **Pertahankan** — beberapa hal yang paling penting, biasanya beserta momennya dalam panggilan.",
                  "**Scorecard** — setiap kriteria, lulus atau belum, dan apa yang sebaiknya dikatakan lain kali.",
                  "**Momen penting** — keberatan dan tanda minat membeli menurut urutan waktu, dengan apa yang diucapkan dan cara yang lebih baik.",
                  "**Temukan solusi untuk menutup kekurangan ini** — pengetahuan di pustaka Anda yang menjawab kekurangan itu.",
                ],
              },
              {
                type: "shot",
                label: "Hasil refleksi",
                caption: "Penilaian, tanda-tanda, dan coaching",
                visual: {
                  type: "bars",
                  title: "Refleksi · Pertemuan pertama",
                  meta: "Penilaian: Bagus · membaik",
                  items: [
                    { label: "Pertanyaan penggalian", value: 78, tone: "strength", tag: "KEKUATAN" },
                    { label: "Menjawab keberatan anggaran", value: 62, tone: "strength", tag: "KEKUATAN" },
                    { label: "Menyepakati langkah berikutnya", value: 38, tone: "gap", tag: "KURANG" },
                  ],
                  note: {
                    label: "COACHING",
                    text: "Pastikan tanggal pertemuan berikutnya sebelum menutup telepon.",
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  },
];

export const idGuide = buildGuide({
  home: "/id/guide/",
  guides,
  page: {
    metadata: {
      title: "Panduan",
      description:
        "Panduan langkah demi langkah untuk admin dan tim sales yang memakai Repskill: Panduan Admin, Panduan Pengguna, dan usulan fitur.",
    },
    eyebrow: "Pusat Bantuan",
    title: "Apa yang bisa kami bantu?",
    lead: "Panduan langkah demi langkah untuk admin dan tim sales yang memakai Repskill.",
    searchPlaceholder: "Cari di panduan…",
    searchLabel: "Cari di panduan",
    clearSearch: "Hapus pencarian",
    browse: "Lihat isi panduan",
    home: "Panduan",
    article: "Artikel",
    prev: "Sebelumnya",
    next: "Berikutnya",
    readGuide: "Buka panduan",
    notFound: "Tidak menemukan yang Anda cari?",
    results: "Hasil Pencarian",
    foundOne: "{n} artikel cocok dengan “{q}”.",
    foundMany: "{n} artikel cocok dengan “{q}”.",
    empty: "Tidak ada artikel yang cocok. Coba kata lain, atau beri tahu kami apa yang kurang.",
  },
  featureRequest: {
    slug: "feature-request",
    label: "Usulkan Fitur",
    title: "Usulkan Fitur",
    lead: "Ada yang kurang, atau punya ide yang bisa membantu tim Anda menjual? Ceritakan kepada kami. Kami membaca setiap usulan.",
    form: {
      source: "repskill.ai/id/guide/feature-request",
      type: "feature-request",
      subject: "Feature request",
      fields: {
        name: "Nama Anda",
        email: "Email Kantor",
        message: "Apa yang sebaiknya kami buat?",
        messagePlaceholder: "Jelaskan fiturnya dan mengapa itu membantu tim Anda…",
      },
      errors: {
        name: "Isi nama Anda.",
        email: "Isi email kantor yang benar.",
        message: "Jelaskan apa yang ingin Anda usulkan.",
        messageShort: "Ceritakan sedikit lebih lengkap.",
      },
      submit: "Kirim Usulan",
      success: {
        title: "Terima kasih, usulan Anda sudah kami catat",
        body: "Kami membaca setiap usulan. Kalau kami mengerjakannya, kami akan mengabari Anda.",
      },
      error: `Usulan Anda belum terkirim. Coba lagi, atau kirim email ke ${contactEmail}.`,
    },
  },
});
