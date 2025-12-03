"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    name: yup.string().required("Le nom est obligatoire").min(4, "Min 4 caractères"),
    email: yup.string().email("Email invalide").required("Email obligatoire"),
    telephone: yup.string()
        .required("Numéro de téléphone obligatoire")
        .matches(/^[0-9]{8}$/, "Longueur exacte de 8 chiffres"),
    message: yup.string()
        .required("Message est obligatoire")
        .max(30, "Longueur maximale de 30 caractères"),
}).required();

export default function ContactForm() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => alert("Message envoyé !");

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium mb-1">Nom</label>
                <input {...register("name")} className="border w-full p-2.5 rounded focus:ring-2 focus:ring-primary outline-none" />
                <p className="text-red-500 text-sm mt-1">{errors.name?.message}</p>
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input {...register("email")} className="border w-full p-2.5 rounded focus:ring-2 focus:ring-primary outline-none" />
                <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Téléphone</label>
                <input {...register("telephone")} type="text" className="border w-full p-2.5 rounded focus:ring-2 focus:ring-primary outline-none" />
                <p className="text-red-500 text-sm mt-1">{errors.telephone?.message}</p>
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea {...register("message")} className="border w-full p-2.5 rounded focus:ring-2 focus:ring-primary outline-none" rows="4"></textarea>
                <p className="text-red-500 text-sm mt-1">{errors.message?.message}</p>
            </div>
            <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg w-full font-bold hover:bg-blue-600 transition">Envoyer</button>
        </form>
    );
}