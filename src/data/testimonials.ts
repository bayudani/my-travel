export type Testimonial = {
  name: string;
  avatar: string;
  location: string;
  rating: number;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Wijaya",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    location: "Jakarta",
    rating: 5,
    text: "Pengalaman luar biasa! MyTravel mengatur perjalanan Bali kami dengan sempurna. Semua detail diperhatikan, dari hotel hingga tur. Highly recommended!",
  },
  {
    name: "Budi Santoso",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    location: "Surabaya",
    rating: 5,
    text: "Paket Tokyo Explorer-nya amazing! Tour guide sangat knowledgeable, itinerary padat tapi tidak terburu-buru. Pasti booking lagi untuk trip berikutnya.",
  },
  {
    name: "Dewi Lestari",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    location: "Bandung",
    rating: 4,
    text: "Labuan Bajo Explorer adalah trip terbaik yang pernah saya lakukan! Sunrise di Pulau Padar tidak terlupakan. Tim MyTravel sangat profesional.",
  },
  {
    name: "Alex Kurniawan",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    location: "Medan",
    rating: 5,
    text: "Singapore Escape pas untuk liburan singkat. Semua transportasi dan tiket sudah diurus, tinggal datang dan happy! Thanks MyTravel.",
  },
];
