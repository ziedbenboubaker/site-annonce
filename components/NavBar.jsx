"use client"; // <--- Add this at the very top because we use onClick
import Link from 'next/link';

export default function NavBar() {
    const links = [
        { name: "Accueil", path: "/" },
        { name: "Annonces", path: "/annonces" },
        { name: "Inscription", path: "/inscription" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
            <div className="text-2xl font-bold text-secondary font-montserrat">
                BALLOUCHI
            </div>

            <ul className="flex space-x-8">
                {links.map((link) => (
                    <li key={link.name}>
                        <Link
                            href={link.path}
                            className="text-gray-700 font-montserrat font-medium hover:text-primary transition-colors duration-300 hover:underline"
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>

            {/* UPDATE THIS BUTTON */}
            <button
                onClick={() => alert("Le module de connexion n'est pas demandé pour cet examen.")}
                className="bg-secondary text-white px-5 py-2 rounded-lg hover:bg-red-700 transition shadow cursor-pointer"
            >
                Connexion
            </button>
        </nav>
    );
}