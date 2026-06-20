import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionEyebrow, SectionTitle } from "@/components/shared/SectionEyebrow";
import aboutImg from "@/assets/about.jpg";
import cappadociaImg from "@/assets/cappadocia.jpg";
import agentImg from "@/assets/agent.jpg";
import mountainsImg from "@/assets/mountains.jpg";
import { ArrowRight, Target, CheckCircle, Award, Users, Globe } from "lucide-react";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang Kami — MyTravel" },
      { name: "description", content: "Kenali lebih dekat MyTravel, agen perjalanan terpercaya dengan pengalaman 10+ tahun." },
      { property: "og:title", content: "Tentang Kami — MyTravel" },
      { property: "og:description", content: "Kenali lebih dekat MyTravel, agen perjalanan terpercaya." },
    ],
  }),
  component: TentangPage,
});

function TentangPage() {
  return (
    <div className="pt-28">
      <HeroSection />
      <StorySection />
      <VisionMissionSection />
      <StatsSection />
      <TeamSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[45vh] min-h-[340px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${aboutImg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/50 to-navy/30" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]" />
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="font-script text-3xl text-gold">Tentang Kami</p>
            <h1 className="mt-2 font-display text-5xl leading-tight text-cream md:text-6xl">
              Mitra Perjalanan
              <br />
              Terpercaya Anda
            </h1>
            <p className="mt-4 max-w-lg text-sm text-cream/70 leading-relaxed">
              Sejak 2014, MyTravel telah menjadi mitra perjalanan andalan ribuan wisatawan Indonesia.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-16 w-full bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function StorySection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid items-center gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SectionEyebrow>Cerita Kami</SectionEyebrow>
          <SectionTitle>Dari Mimpi Menjadi Kenyataan</SectionTitle>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
            MyTravel lahir dari kecintaan kami terhadap perjalanan dan keinginan untuk berbagi pengalaman wisata terbaik dengan sesama. Berawal dari sebuah biro perjalanan kecil di Jakarta, kami tumbuh menjadi salah satu agen perjalanan terkemuka di Indonesia.
          </p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Dengan lebih dari 10.000 pelanggan puas, kami terus berinovasi memberikan layanan perjalanan yang personal, aman, dan tak terlupakan.
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            <div>
              <p className="font-display text-3xl text-navy">10.000+</p>
              <p className="text-xs text-muted-foreground">Pelanggan Puas</p>
            </div>
            <div>
              <p className="font-display text-3xl text-navy">50+</p>
              <p className="text-xs text-muted-foreground">Destinasi</p>
            </div>
            <div>
              <p className="font-display text-3xl text-navy">8+</p>
              <p className="text-xs text-muted-foreground">Tahun</p>
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-2">
          <img
            src={cappadociaImg}
            alt="Tim MyTravel"
            className="rounded-2xl object-cover w-full h-[420px]"
            loading="lazy"
          />
          <div className="absolute -bottom-4 right-4 rounded-2xl bg-white px-6 py-4 shadow-lg ring-1 ring-border/50">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <Award className="h-5 w-5 text-gold" />
              </div>
              <div>
                <p className="text-xs font-semibold text-navy">Terpercaya</p>
                <p className="text-[10px] text-muted-foreground">Berizin Resmi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionMissionSection() {
  return (
    <section className="bg-muted/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <SectionEyebrow>Visi & Misi</SectionEyebrow>
          <div className="flex justify-center">
            <SectionTitle>Komitmen Kami</SectionTitle>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          <div className="rounded-2xl bg-white p-8 ring-1 ring-border/50 lg:col-span-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/20">
              <Target className="h-6 w-6 text-gold" />
            </div>
            <h3 className="mt-5 font-display text-2xl text-navy">Visi Kami</h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xl">
              Menjadi agen perjalanan terdepan di Indonesia yang dikenal akan layanan premium, inovasi, dan dedikasi dalam menciptakan pengalaman perjalanan yang tak terlupakan.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl lg:col-span-2 row-span-2">
            <img
              src={agentImg}
              alt="Tim MyTravel"
              className="h-full w-full object-cover min-h-[280px]"
              loading="lazy"
            />
          </div>

          <div className="rounded-2xl bg-white p-8 ring-1 ring-border/50 lg:col-span-2 lg:row-start-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-cream">01</span>
            <h4 className="mt-3 font-display text-lg text-navy">Pelayanan Premium</h4>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Memberikan pelayanan perjalanan berkualitas tinggi dengan harga kompetitif.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 ring-1 ring-border/50 lg:col-span-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-cream">02</span>
            <h4 className="mt-3 font-display text-lg text-navy">Kemitraan Strategis</h4>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Menjalin kemitraan strategis dengan penyedia layanan terbaik di industri.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 ring-1 ring-border/50 lg:col-span-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-cream">03</span>
            <h4 className="mt-3 font-display text-lg text-navy">Kepuasan Pelanggan</h4>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Mengutamakan kepuasan dan keamanan pelanggan dalam setiap perjalanan.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 ring-1 ring-border/50 lg:col-span-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-cream">04</span>
            <h4 className="mt-3 font-display text-lg text-navy">Inovasi Berkelanjutan</h4>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Terus berinovasi dalam menghadirkan pengalaman travel yang unik dan berkesan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: "10.000+", label: "Pelanggan Puas", icon: <Users className="h-5 w-5" /> },
          { value: "50+", label: "Destinasi Tersedia", icon: <Globe className="h-5 w-5" /> },
          { value: "100+", label: "Mitra Hotel", icon: <Award className="h-5 w-5" /> },
          { value: "8+", label: "Tahun Pengalaman", icon: <CheckCircle className="h-5 w-5" /> },
        ].map((stat) => (
          <div key={stat.label} className="group rounded-2xl bg-white p-6 ring-1 ring-border/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-gold transition-all duration-300 group-hover:bg-gold/20 group-hover:scale-105">
                {stat.icon}
              </div>
              <div>
                <p className="font-display text-2xl text-navy">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="bg-muted/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <SectionEyebrow>Tim Kami</SectionEyebrow>
          <div className="flex justify-center">
            <SectionTitle>Pahlawan di Balik Perjalanan Anda</SectionTitle>
          </div>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Ayu Pratiwi", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
            { name: "Dimas Ardian", role: "Head of Operations", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
            { name: "Rina Wijaya", role: "Tour Specialist", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
            { name: "Bambang Sutejo", role: "Customer Relation", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
          ].map((member) => (
            <div key={member.name} className="group text-center">
              <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full ring-2 ring-muted transition-all duration-300 group-hover:ring-gold group-hover:shadow-lg">
                <img
                  src={member.img}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="mt-4 font-display text-lg text-navy">{member.name}</h3>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
