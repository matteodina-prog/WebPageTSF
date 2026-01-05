import Image from "next/image";
import logo from "@/public/logo.jpg";

export default function Home() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">

      {/* Sfondo fotografico */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/sfondo.jpg"
          alt="Sfondo"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Overlay scuro */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      {/* Contenuto centrale */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">

        {/* Logo centrato a forma di cerchio */}
        <div className="w-32 h-32 mb-8 overflow-hidden rounded-full">
          <Image
            src={logo}
            alt="TORINOSULFILO Logo"
            width={128}
            height={128}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Titolo principale */}
        <h1 className="font-[HelveticaNeue-Bold] text-white text-6xl md:text-8xl leading-tight">
          TORINOSULFILO
        </h1>

        {/* Sottotitolo */}
        <p className="text-white/70 text-xl md:text-2xl mt-4 mb-12">
          Tecnologia, forma e visione. Il futuro del design minimalista.
        </p>

        {/* Pulsante CTA */}
        <button className="px-8 py-4 rounded-lg font-semibold bg-white/10 text-white hover:bg-white/20 transition">
          Scopri di più
        </button>

      </div>
    </section>
  );
}
