import type { Texts } from './en.ts';

export const id: Texts = {
  title: 'Pemeriksaan aksesibilitas: {site}',
  date: 'Tanggal',
  pages: 'Halaman yang diperiksa',
  weights: {
    stop: 'Ada yang tidak bisa melanjutkan di sini',
    hard: 'Sulit digunakan',
    advice: 'Tidak wajib, tetapi membantu',
  },
  clean: 'Program tidak menemukan apa pun yang perlu diperbaiki.',
  limits:
    'Program hanya menemukan sebagian masalah. Apakah teksnya masuk akal, apakah urutannya logis, dan bagaimana halaman terdengar di pembaca layar harus dinilai oleh manusia. Laporan ini bukan sertifikat.',
  way: 'Jalur tombol Tab',
  wayText:
    'Beginilah orang tanpa tetikus bergerak di halaman. Setiap angka adalah satu kali menekan tombol Tab.',
  wayStops: 'Perhentian: {count}.',
  wayCut: 'Program berhenti menghitung setelah {count} perhentian, jadi sisa halaman tidak dilalui.',
  wayNone: 'Tombol Tab tidak berhenti di mana pun di halaman ini.',
  wayPicture: 'Gambar halaman dengan perhentian tombol Tab digambar di atasnya',
  place: 'Di mana',
  code: 'Kode',
  change: 'Yang perlu diubah',
  more: 'Tempat lain dengan kesalahan yang sama: {count}',
  rule: 'WCAG {number}, tingkat {level}',
  now: 'Sekarang',
  better: 'Cukup',
  picture: 'Tempat di halaman, diberi bingkai',
  failed: 'Halaman yang tidak bisa dibuka',
  rules: {
    trap: {
      what: 'Papan ketik terjebak di sini: tombol Tab hanya berputar-putar. Tempat yang tidak bisa dicapai lagi: {missed}.',
      fix: 'Biarkan Tab keluar dari elemen terakhir dan Shift+Tab dari elemen pertama. Hanya dialog yang terbuka yang boleh menahan fokus, dan tombol Escape harus bisa menutupnya.',
    },
    mouseOnly: {
      what: 'Ini hanya bereaksi terhadap tetikus. Orang yang memakai papan ketik, sakelar, atau pembaca layar tidak bisa menekannya.',
      fix: 'Gunakan elemen button, atau tautan jika membuka halaman lain. Sebuah div yang bisa diklik memerlukan tabindex, role, dan penanganan sendiri untuk Enter dan Spasi.',
    },
    'mouseOnly.skipped': {
      what: 'Tombol Tab melewatinya, jadi ini tidak bisa dipakai tanpa tetikus.',
      fix: 'Cari skrip yang langsung mengambil fokus kembali, seperti onfocus="blur()", atau yang memindahkannya ke tempat lain.',
    },
    'nameless.button': {
      what: 'Pembaca layar hanya berkata “tombol” di sini, tanpa menjelaskan kegunaannya.',
      fix: 'Beri teks pada tombol. Jika hanya menampilkan ikon, tambahkan aria-label berisi tindakannya, misalnya “Tutup”.',
    },
    'nameless.link': {
      what: 'Pembaca layar hanya berkata “tautan” di sini, tanpa menjelaskan tujuannya.',
      fix: 'Beri teks pada tautan. Jika isinya hanya gambar, sebutkan tujuannya dalam teks alt gambar.',
    },
    field: {
      what: 'Kolom ini tidak punya label. Orang yang tidak bisa melihat halaman tidak tahu apa yang harus diisi.',
      fix: 'Hubungkan label dengan kolom: <label for="…"> dengan id kolom, atau letakkan kolom di dalam label.',
    },
    placeholder: {
      what: 'Hanya petunjuk “{text}” yang menjelaskan isi kolom ini, dan petunjuk itu hilang begitu huruf pertama diketik.',
      fix: 'Tambahkan label yang tetap terlihat. Petunjuk boleh tetap ada sebagai contoh.',
    },
    focusUnseen: {
      what: 'Tidak ada yang berubah di sini saat fokus tiba, sehingga pengguna papan ketik kehilangan posisinya.',
      fix: 'Beri :focus-visible garis tepi yang jelas, misalnya outline: 3px solid. Cari outline: none di dalam gaya.',
    },
    focusCovered: {
      what: 'Saat fokus tiba, elemen ini sepenuhnya berada di belakang elemen lain: {cover}.',
      fix: 'Sediakan ruang untuk bilah tetap dengan scroll-padding, atau pindahkan fokus ke lapisan paling atas.',
    },
    focusHidden: {
      what: 'Fokus berpindah ke sesuatu yang tidak terlihat.',
      fix: 'Keluarkan menu dan dialog yang tertutup dari urutan dengan display: none, hidden, atau inert. Tautan untuk melompat ke isi harus muncul saat mendapat fokus.',
    },
    image: {
      what: 'Gambar ini tidak punya teks alternatif. Pembaca layar melewatinya atau membacakan nama berkasnya.',
      fix: 'Tambahkan alt dan tuliskan apa yang disampaikan gambar. Jika hanya hiasan, tulis alt="".',
    },
    'image.file': {
      what: 'Teks alternatifnya hanya nama berkas: “{alt}”.',
      fix: 'Tuliskan apa yang tampak di gambar dan mengapa gambar itu ada di sana.',
    },
    frame: {
      what: 'Halaman yang disematkan ini tidak punya judul, jadi pembaca layar tidak bisa menyebutkan isinya.',
      fix: 'Tambahkan title pada iframe, misalnya “Peta dengan alamat kami”.',
    },
    reference: {
      what: '{attribute} menunjuk ke “{id}”, tetapi tidak ada id itu di halaman.',
      fix: 'Perbaiki id atau hapus atributnya.',
    },
    contrast: {
      what: 'Teks sulit dibedakan dari latarnya: kontrasnya {ratio} banding 1, padahal diperlukan paling sedikit {wanted} banding 1.',
      fix: 'Buat teks lebih gelap atau lebih terang, atau ubah latarnya.',
    },
    'contrast.picture': {
      what: 'Di beberapa bagian teks tenggelam dalam gambar atau gradasi di belakangnya: kontrasnya {ratio} banding 1, padahal diperlukan paling sedikit {wanted} banding 1.',
      fix: 'Letakkan lapisan polos atau setengah tembus pandang di antara gambar dan teks.',
    },
    narrow: {
      what: 'Ini tidak muat di layar sempit: halaman memerlukan {width} piksel, yang tersedia 320. Hal yang sama terjadi di komputer dengan pembesaran 400%.',
      fix: 'Ganti lebar tetap dengan max-width dan biarkan kolom turun ke bawah. Hanya tabel, peta, dan sejenisnya yang boleh lebih lebar, di dalam kotak yang bisa digulir sendiri.',
    },
    spacing: {
      what: 'Jika pembaca memperlebar jarak antarhuruf dan antarbaris, sebagian teks ini terpotong.',
      fix: 'Ganti tinggi tetap dengan min-height, dan jangan sembunyikan yang tidak muat.',
    },
    zoom: {
      what: 'Halaman ini melarang pembesaran dengan dua jari.',
      fix: 'Hapus user-scalable=no dan maximum-scale dari tag viewport.',
    },
    target: {
      what: 'Ini sulit ditekan dengan tepat: {width} kali {height} piksel, dengan tetangga yang sangat dekat.',
      fix: 'Perbesar menjadi paling sedikit 24 kali 24 piksel dengan padding, atau beri jarak lebih di sekelilingnya.',
    },
    motion: {
      what: 'Ini terus bergerak meskipun pengunjung sudah meminta sistem mengurangi gerakan. Ini mengganggu, dan sebagian orang menjadi pusing.',
      fix: 'Hentikan animasi di dalam @media (prefers-reduced-motion: reduce), atau sediakan tombol jeda.',
    },
    sound: {
      what: 'Suara mulai sendiri dan menenggelamkan pembaca layar.',
      fix: 'Hapus autoplay, atau mulai tanpa suara.',
    },
    language: {
      what: 'Halaman tidak menyebutkan bahasanya, sehingga pembaca layar bisa membacanya dengan lafal yang salah.',
      fix: 'Sebutkan bahasa dalam tag html, misalnya lang="id".',
    },
    'language.wrong': {
      what: 'Halaman menyebut bahasanya “{lang}”, tetapi teksnya ditulis dengan aksara lain.',
      fix: 'Ubah lang dalam tag html bersama dengan bahasa teksnya.',
    },
    title: {
      what: 'Halaman tidak punya judul. Judul adalah hal pertama yang diucapkan pembaca layar dan nama tab.',
      fix: 'Tambahkan title: nama halaman dulu, lalu nama situs.',
    },
    'headings.none': {
      what: 'Tidak ada judul utama. Banyak pengguna pembaca layar mencari jalan dengan melompat dari judul ke judul.',
      fix: 'Tandai nama halaman sebagai h1.',
    },
    'headings.jump': {
      what: 'Judul melompat dari tingkat {from} ke tingkat {to}, seolah ada yang hilang di antaranya.',
      fix: 'Pilih tingkat menurut susunan halaman, dan atur ukurannya dengan CSS.',
    },
    main: {
      what: 'Bagian utama halaman tidak ditandai, jadi pembaca layar tidak bisa langsung melompat ke sana.',
      fix: 'Letakkan isi di dalam elemen main.',
    },
  },
};
