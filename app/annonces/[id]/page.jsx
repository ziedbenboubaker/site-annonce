"use client";
import { annonces } from "@/data/annonces";
import { useParams } from "next/navigation";
import DetailsAnnonceCard from "@/components/DetailsAnnonceCard";

export default function DetailPage() {
    const params = useParams();
    const id = parseInt(params.id);
    const annonce = annonces.find((a) => a.id === id);

    if (!annonce) return <div className="text-center py-20 text-2xl font-bold text-gray-400">Annonce non trouvée</div>;

    return (
        <div className="py-10">
            <DetailsAnnonceCard annonce={annonce} />
        </div>
    );
}