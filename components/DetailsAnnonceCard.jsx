"use client";

export default function DetailsAnnonceCard({ annonce }) {
    return (
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 h-96 lg:h-auto bg-gray-100">
                <img src={annonce.image} alt={annonce.nom} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 lg:w-1/2 flex flex-col justify-center">
                <div>
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">{annonce.categorie}</span>
                    <h1 className="text-4xl font-bold mb-6 font-itim text-gray-900">{annonce.nom}</h1>
                    <p className="text-gray-600 mb-8 text-lg leading-relaxed">{annonce.description}</p>
                    <div className="text-4xl text-primary font-bold mb-8">{annonce.prix} <span className="text-xl text-gray-500">TND</span></div>
                </div>
                <button
                    onClick={() => alert("Commande confirmée")}
                    className="bg-green-600 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-lg w-full"
                >
                    Commander maintenant
                </button>
            </div>
        </div>
    );
}