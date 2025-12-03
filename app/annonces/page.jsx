"use client";
import { useState } from "react";
import { annonces } from "@/data/annonces";
import AnnonceList from "@/components/AnnonceList";

export default function AnnoncesPage() {
    const [searchTerm, setSearchTerm] = useState("");

    // Data filtering
    const filteredAnnonces = annonces.filter((annonce) =>
        annonce.nom.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h1 className="text-4xl font-itim text-center mb-8 text-primary">Nos Annonces</h1>

            {/* Search Bar */}
            <div className="mb-10 flex justify-center">
                <input
                    type="text"
                    placeholder="Rechercher une annonce par mot clé..."
                    className="border-2 border-gray-300 p-4 rounded-full w-full max-w-lg focus:outline-none focus:border-primary focus:ring-4 focus:ring-blue-100 transition shadow-sm"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Call List Component */}
            <AnnonceList data={filteredAnnonces} />
        </div>
    );
}