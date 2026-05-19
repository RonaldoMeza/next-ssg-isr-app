import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Character, CharacterListResponse } from "../../../types/rick-and-morty";

const TEN_DAYS = 60 * 60 * 24 * 10;

interface CharacterPageProps {
    params: Promise<{
        id: string;
    }>;
}

async function getCharacter(id: string): Promise<Character> {
    const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
        next: { revalidate: TEN_DAYS },
    });

    if (!res.ok) {
        notFound();
    }

    return res.json();
}

async function getTotalCharacters(): Promise<number> {
    const res = await fetch("https://rickandmortyapi.com/api/character", {
        cache: "force-cache",
    });

    if (!res.ok) {
        throw new Error("Error al obtener el total de personajes");
    }

    const data: CharacterListResponse = await res.json();

    return data.info.count;
}

export async function generateStaticParams() {
    const totalCharacters = await getTotalCharacters();

    return Array.from({ length: totalCharacters }, (_, index) => ({
        id: (index + 1).toString(),
    }));
}

export async function generateMetadata({
    params,
}: CharacterPageProps): Promise<Metadata> {
    const { id } = await params;
    const character = await getCharacter(id);

    return {
        title: `${character.name} - Rick and Morty`,
        description: `Detalle del personaje ${character.name}`,
    };
}

function getStatusColor(status: string) {
    if (status === "Alive") return "bg-green-500";
    if (status === "Dead") return "bg-red-500";
    return "bg-gray-500";
}

export default async function CharacterDetailPage({
    params,
}: CharacterPageProps) {
    const { id } = await params;
    const character = await getCharacter(id);

    return (
        <main className="p-8">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="bg-gradient-to-r from-black via-green-950 to-black p-8 text-center">
                    <h1 className="text-5xl font-bold text-white mb-3">
                        {character.name}
                    </h1>

                    <p className="text-green-300 text-xl">
                        Personaje #{character.id}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                    <div className="flex justify-center">
                        <Image
                            width={400}
                            height={400}
                            src={character.image}
                            alt={character.name}
                            className="rounded-2xl shadow-xl w-full max-w-sm"
                            priority
                        />
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Información del personaje
                        </h2>

                        <div className="space-y-4 text-gray-700">
                            <p>
                                <strong>ID:</strong> {character.id}
                            </p>

                            <p>
                                <strong>Nombre:</strong> {character.name}
                            </p>

                            <p>
                                <strong>Estado:</strong>{" "}
                                <span
                                    className={`${getStatusColor(character.status)} text-white px-3 py-1 rounded-full text-sm font-bold`}
                                >
                                    {character.status}
                                </span>
                            </p>

                            <p>
                                <strong>Especie:</strong> {character.species}
                            </p>

                            <p>
                                <strong>Tipo:</strong>{" "}
                                {character.type ? character.type : "Sin tipo especificado"}
                            </p>

                            <p>
                                <strong>Género:</strong> {character.gender}
                            </p>

                            <p>
                                <strong>Origen:</strong> {character.origin.name}
                            </p>

                            <p className="break-all">
                                <strong>URL de origen:</strong>{" "}
                                {character.origin.url ? character.origin.url : "Sin URL"}
                            </p>

                            <p>
                                <strong>Ubicación actual:</strong> {character.location.name}
                            </p>

                            <p className="break-all">
                                <strong>URL de ubicación:</strong>{" "}
                                {character.location.url ? character.location.url : "Sin URL"}
                            </p>

                            <p>
                                <strong>Cantidad de episodios:</strong>{" "}
                                {character.episode.length}
                            </p>

                            <p className="break-all">
                                <strong>URL del personaje:</strong> {character.url}
                            </p>

                            <p>
                                <strong>Fecha de creación:</strong>{" "}
                                {new Date(character.created).toLocaleDateString("es-PE")}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-8 bg-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Episodios
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {character.episode.map((episodeUrl, index) => (
                            <div
                                key={episodeUrl}
                                className="bg-white border border-gray-200 rounded-lg p-3 text-gray-700 break-all"
                            >
                                <strong>Episodio {index + 1}:</strong> {episodeUrl}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-8 bg-white">
                    <Link
                        href="/rick-and-morty"
                        className="inline-block bg-black hover:bg-green-800 text-white font-bold px-6 py-3 rounded-lg transition"
                    >
                        ← Volver a la lista
                    </Link>
                </div>
            </div>
        </main>
    );
}