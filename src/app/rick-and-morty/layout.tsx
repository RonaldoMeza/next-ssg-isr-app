import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { IoPlanetOutline } from "react-icons/io5";

export const metadata: Metadata = {
    title: "Rick and Morty - Next.js",
    description: "Aplicación con rutas estáticas, dinámicas, CSR, SSG e ISR",
};

interface RickAndMortyLayoutProps {
    children: ReactNode;
}

export default function RickAndMortyLayout({
    children,
}: RickAndMortyLayoutProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-green-950">
            <nav className="bg-black/40 backdrop-blur-sm sticky top-0 z-50 border-b border-green-400/20">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <Link
                        href="/rick-and-morty"
                        className="text-white text-2xl font-bold hover:text-green-400 transition"
                    >
                        <IoPlanetOutline size={30} className="inline-block mr-2" />
                        Rick and Morty App
                    </Link>

                    <Link
                        href="/pokemon"
                        className="text-sm text-green-300 hover:text-white transition"
                    >
                        Ir a Pokédex
                    </Link>
                </div>
            </nav>

            {children}
        </div>
    );
}