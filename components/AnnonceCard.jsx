import Link from "next/link";

export default function AnnonceCard({ annonce }) {
    return (
        <div className="bg-white border rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="h-56 w-full bg-gray-200 relative">
                <img
                    src={annonce.image}
                    alt={annonce.nom}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-5">
        <span className="bg-blue-100 text-primary text-xs px-3 py-1 rounded-full font-bold uppercase">
          {annonce.categorie}
        </span>
                <h2 className="text-xl font-bold mt-3 mb-2 text-gray-800 line-clamp-1">{annonce.nom}</h2>
                <p className="text-secondary font-bold text-2xl">{annonce.prix} TND</p>

                <Link href={`/annonces/${annonce.id}`}>
                    <button className="mt-4 w-full bg-gray-800 text-white py-2.5 rounded-lg hover:bg-gray-700 transition">
                        Voir détails
                    </button>
                </Link>
            </div>
        </div>
    );
}