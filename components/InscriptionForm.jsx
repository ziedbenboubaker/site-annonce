"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useRouter } from "next/navigation"; // Import Router for redirection

const schema = yup.object({
    nom: yup.string().required("Obligatoire").min(5, "Min 5 caractères"),
    cin: yup.string()
        .required("Obligatoire")
        .matches(/^[0-9]{8}$/, "Doit contenir 8 chiffres exacts"), // Strict check
    email: yup.string().email("Invalide").required("Obligatoire"),
    password: yup.string().required("Obligatoire").min(6, "Min 6 caractères"),
    confirmPassword: yup.string()
        .oneOf([yup.ref('password'), null], 'Doit être identique au mot de passe')
        .required("Obligatoire"),
    conditions: yup.boolean().oneOf([true], 'Acceptation requise').required()
}).required();

export default function InscriptionForm() {
    const router = useRouter(); // Initialize router
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    // UPDATE THE SUBMIT FUNCTION
    const onSubmit = (data) => {
        console.log(data);
        // 1. Show success message
        alert(`Inscription réussie pour ${data.nom} ! \n(Ceci est une simulation)`);
        // 2. Redirect to Home page
        router.push("/");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* ... (Inputs remain the same) ... */}

            <div>
                <input {...register("nom")} placeholder="Nom complet" className="border w-full p-3 rounded-lg" />
                <p className="text-red-500 text-xs mt-1">{errors.nom?.message}</p>
            </div>
            <div>
                <input {...register("cin")} placeholder="CIN (8 chiffres)" type="text" className="border w-full p-3 rounded-lg" />
                <p className="text-red-500 text-xs mt-1">{errors.cin?.message}</p>
            </div>
            <div>
                <input {...register("email")} placeholder="Email" className="border w-full p-3 rounded-lg" />
                <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
            </div>
            <div>
                <input {...register("password")} type="password" placeholder="Mot de passe" className="border w-full p-3 rounded-lg" />
                <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
            </div>
            <div>
                <input {...register("confirmPassword")} type="password" placeholder="Confirmer mot de passe" className="border w-full p-3 rounded-lg" />
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword?.message}</p>
            </div>
            <div className="flex items-center gap-2">
                <input type="checkbox" {...register("conditions")} id="cond" className="w-5 h-5 cursor-pointer" />
                <label htmlFor="cond" className="text-sm text-gray-700 cursor-pointer">J'accepte les conditions générales</label>
            </div>
            <p className="text-red-500 text-xs">{errors.conditions?.message}</p>

            {/* Ensure type="submit" is present */}
            <button type="submit" className="bg-secondary text-white px-6 py-3 rounded-lg w-full font-bold hover:bg-red-700 transition shadow-lg cursor-pointer">
                Sinscrire
            </button>
        </form>
    );
}