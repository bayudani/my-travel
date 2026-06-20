import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import baliImg from "@/assets/bali.jpg";
import labuanImg from "@/assets/labuan.jpg";
import tokyoImg from "@/assets/tokyo.jpg";
import singaporeImg from "@/assets/singapore.jpg";
import cappadociaImg from "@/assets/cappadocia.jpg";
import mountainsImg from "@/assets/mountains.jpg";
import testiImg from "@/assets/testi.jpg";
import footerImg from "@/assets/footer.jpg";

export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
};

export const gallery: GalleryItem[] = [
  { src: g1, alt: "Pantai tropis dengan pasir putih", category: "Pantai" },
  { src: g2, alt: "Pegunungan di pagi hari", category: "Alam" },
  { src: g3, alt: "Pasar tradisional yang ramai", category: "Budaya" },
  { src: g4, alt: "Pura dengan latar sunset", category: "Budaya" },
  { src: baliImg, alt: "Resort tepi pantai mewah", category: "Pantai" },
  { src: labuanImg, alt: "Pulau eksotis dengan pasir pink", category: "Petualangan" },
  { src: tokyoImg, alt: "Kota metropolitan modern", category: "Kota" },
  { src: singaporeImg, alt: "City skyline modern di malam hari", category: "Kota" },
  { src: cappadociaImg, alt: "Balloon di atas Cappadocia", category: "Petualangan" },
  { src: mountainsImg, alt: "Lembah hijau dengan danau", category: "Alam" },
  { src: testiImg, alt: "Wisatawan menikmati perjalanan", category: "Petualangan" },
  { src: footerImg, alt: "Matahari terbenam di laut", category: "Pantai" },
];
