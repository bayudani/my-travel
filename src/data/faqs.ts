export type FAQ = {
  question: string;
  answer: string;
  category: string;
};

export const faqs: FAQ[] = [
  {
    question: "Bagaimana cara booking paket wisata?",
    answer: "Anda dapat booking melalui website, WhatsApp, atau datang langsung ke kantor kami. Tim kami akan membantu Anda memilih paket yang sesuai.",
    category: "Umum",
  },
  {
    question: "Apakah harga sudah termasuk tiket pesawat?",
    answer: "Tergantung paket yang dipilih. Beberapa paket sudah termasuk tiket pesawat, sebagian lainnya belum. Silakan cek detail paket atau hubungi kami.",
    category: "Pembayaran",
  },
  {
    question: "Metode pembayaran apa yang tersedia?",
    answer: "Kami menerima transfer bank (BCA, Mandiri, BNI), kartu kredit, dan e-wallet (GoPay, OVO, Dana). Tersedia juga cicilan 0% dengan kartu kredit.",
    category: "Pembayaran",
  },
  {
    question: "Bagaimana jika saya ingin cancel?",
    answer: "Pembatalan dapat dilakukan dengan syarat dan ketentuan yang berlaku. Biaya pembatalan tergantung pada waktu pembatalan sebelum keberangkatan.",
    category: "Umum",
  },
  {
    question: "Apakah ada tour guide berbahasa Indonesia?",
    answer: "Ya, semua tour guide kami adalah lokal Indonesia yang profesional dan berpengalaman. Untuk tur internasional, guide lokal juga tersedia.",
    category: "Layanan",
  },
  {
    question: "Apakah MyTravel melayani perjalanan bisnis?",
    answer: "Ya, kami melayani corporate travel, MICE (Meeting, Incentive, Conference, Exhibition), dan perjalanan bisnis lainnya dengan layanan premium.",
    category: "Layanan",
  },
  {
    question: "Berapa lama waktu booking yang diperlukan?",
    answer: "Booking dapat dilakukan minimal H-7 untuk paket domestik dan H-14 untuk paket internasional. Untuk last minute, silakan hubungi kami langsung.",
    category: "Umum",
  },
  {
    question: "Apakah ada asuransi perjalanan?",
    answer: "Ya, kami menyediakan asuransi perjalanan sebagai add-on. Sangat disarankan untuk keamanan dan kenyamanan perjalanan Anda.",
    category: "Layanan",
  },
];
