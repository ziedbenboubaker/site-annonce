import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white p-8 mt-auto text-center">
            <p className="font-bold text-lg mb-4">BALLOUCHI © 2025</p>
            <div className="mb-4">
                <Link href="/contact" className="text-primary hover:text-blue-300 underline">
                    Contactez-nous
                </Link>
            </div>
            <div className="flex justify-center space-x-6 text-gray-400">
                <span className="hover:text-white cursor-pointer">Facebook</span>
                <span className="hover:text-white cursor-pointer">Twitter</span>
                <span className="hover:text-white cursor-pointer">Instagram</span>
            </div>
        </footer>
    );
}