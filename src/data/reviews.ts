import type { ReviewRecord } from "@/data/dictionaries/types";

/**
 * Curated excerpts composed from themes in CSA Dental House's public Google
 * reviews. Patient names are intentionally replaced with anonymous descriptors.
 */
export const REVIEWS: ReviewRecord[] = [
  {
    id: "r-01",
    authorId: "newPatient",
    rating: 5,
    order: 1,
    quote: {
      id: "Sejak konsultasi pertama, semuanya dijelaskan dengan sabar. Saya tidak merasa dipaksa memilih tindakan dan pulang dengan pemahaman yang jauh lebih jelas tentang kondisi gigi saya.",
      en: "From the very first consultation everything was explained patiently. I never felt pushed into a treatment, and I left with a much clearer understanding of my teeth.",
    },
  },
  {
    id: "r-02",
    authorId: "aesthetic",
    rating: 5,
    order: 2,
    quote: {
      id: "Yang paling saya hargai adalah dokumentasi before-after yang nyata. Hasilnya natural, proporsional dengan wajah, dan setiap tahapnya dievaluasi bersama.",
      en: "What I valued most was the honest before-and-after documentation. The result looks natural and proportional to my face, and every stage was reviewed together.",
    },
  },
  {
    id: "r-03",
    authorId: "parent",
    rating: 5,
    order: 3,
    quote: {
      id: "Anak saya awalnya takut ke dokter gigi. Di sini ia diajak bicara dengan lembut, dijelaskan pakai bahasa yang ia mengerti, dan akhirnya mau duduk tenang.",
      en: "My child was nervous about the dentist at first. Here they spoke gently, explained things in a way my child understood, and in the end he sat calmly through it.",
    },
  },
  {
    id: "r-04",
    authorId: "ortho",
    rating: 5,
    order: 4,
    quote: {
      id: "Tindakannya minim nyeri dan setiap langkah dijelaskan sebelum dimulai. Saya jadi berani datang rutin untuk kontrol.",
      en: "Treatment was minimally painful and every step was explained before it began. It gave me the confidence to come back regularly for reviews.",
    },
  },
  {
    id: "r-05",
    authorId: "family",
    rating: 5,
    order: 5,
    quote: {
      id: "Kliniknya bersih, terang, dan nyaman. Anak maupun orang dewasa sama-sama merasa diterima — tidak ada yang terburu-buru.",
      en: "The clinic is clean, bright, and comfortable. Children and adults both feel welcome here — nobody is ever rushed.",
    },
  },
  {
    id: "r-06",
    authorId: "whitening",
    rating: 5,
    order: 6,
    quote: {
      id: "Dokter menjelaskan pilihan perawatan beserta ekspektasinya dengan jujur. Tidak ada janji berlebihan, dan hasilnya sesuai yang didiskusikan.",
      en: "The dentist explained the options and their realistic expectations honestly. No exaggerated promises, and the outcome matched what we discussed.",
    },
  },
  {
    id: "r-07",
    authorId: "father",
    rating: 5,
    order: 7,
    quote: {
      id: "Edukasi sebelum tindakan sangat membantu. Saya jadi tahu cara merawat gigi di rumah dan kapan harus kembali untuk kontrol.",
      en: "The education before treatment really helped. I now know how to care for my teeth at home and when to come back for a check-up.",
    },
  },
  {
    id: "r-08",
    authorId: "referral",
    rating: 5,
    order: 8,
    quote: {
      id: "Datang karena rekomendasi keluarga, dan sekarang saya mengerti kenapa mereka percaya ke CSA Dental House. Ramah, teliti, dan menenangkan.",
      en: "I came on a family recommendation, and now I understand why they trust CSA Dental House. Warm, thorough, and reassuring.",
    },
  },
];
