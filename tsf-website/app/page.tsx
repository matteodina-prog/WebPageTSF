import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-4">
      <h1 className="text-5xl font-bold mb-6">
        TSF
      </h1>

      <p className="text-gray-400 max-w-xl mb-8">
        Benvenuto nel sito ufficiale di TSF.
        Innovazione, tecnologia e futuro.
      </p>

      <button className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
        Scopri di più
      </button>
    </section>
  );
}
