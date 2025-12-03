import InscriptionForm from "@/components/InscriptionForm";

export default function InscriptionPage() {
    return (
        <div className="flex justify-center items-center min-h-[80vh]">
            <div className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
                <h2 className="text-3xl font-bold mb-8 text-center font-itim text-secondary">Créer un compte</h2>
                <InscriptionForm />
            </div>
        </div>
    );
}