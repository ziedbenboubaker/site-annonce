import AnnonceCard from "./AnnonceCard";

export default function AnnonceList({ data }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((annonce) => (
                <AnnonceCard key={annonce.id} annonce={annonce} />
            ))}
        </div>
    );
}