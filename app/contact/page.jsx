import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-itim text-center mb-10 text-primary">Contactez-nous</h1>

            <div className="grid md:grid-cols-2 gap-10">
                {/* Col 1: Form */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                    <h2 className="text-2xl font-bold mb-6 font-montserrat">Envoyez-nous un message</h2>
                    <ContactForm />
                </div>

                {/* Col 2: Info & Image */}
                <div className="bg-gray-100 p-8 rounded-2xl shadow-inner flex flex-col items-center text-center">
                    <h3 className="text-2xl font-bold mb-6 font-montserrat text-secondary">Nos Coordonnées</h3>

                    {/* Requested Image */}
                    <div className="w-full h-64 relative mb-6 overflow-hidden rounded-xl shadow-md">
                        <img
                            src="/images/map.jpg"
                            alt="Notre emplacement"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="space-y-4 text-gray-700 text-lg">
                        <p>📍 123 Avenue Habib Bourguiba, Tunis</p>
                        <p>📞 71 123 456</p>
                        <p>✉️ contact@ballouchi.tn</p>
                    </div>
                </div>
            </div>
        </div>
    );
}