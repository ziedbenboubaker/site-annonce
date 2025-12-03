import Link from "next/link";

export default function Home() {
  return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        {/* Banner Container */}
        <div
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl p-10 md:p-24 text-center bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/banner.jpg')",
              // Fallback color if image fails to load
              backgroundColor: "#1f2937"
            }}
        >
          {/* Dark Overlay (Important for text readability) */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content (Z-index 10 ensures it sits ON TOP of the overlay) */}
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 font-itim leading-tight text-white">
              Trouvez la bonne affaire <br/> près de chez vous !
            </h2>

            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-montserrat">
              La meilleure plateforme pour acheter et vendre en Tunisie.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/annonces">
                <button className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-lg w-full sm:w-auto transform hover:scale-105 duration-200 cursor-pointer">
                  Voir les Annonces
                </button>
              </Link>

              <Link href="/inscription">
                <button className="bg-secondary hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-lg w-full sm:w-auto transform hover:scale-105 duration-200 cursor-pointer">
                  Sinscrire
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
  );
}