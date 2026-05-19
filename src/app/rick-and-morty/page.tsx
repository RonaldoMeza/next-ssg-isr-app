import Image from "next/image";
import Link from "next/link";
import { Character, CharacterListResponse } from "../../types/rick-and-morty";
import CharacterSearch from "./components/CharacterSearch";

export const dynamic = "force-static";

async function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchCharactersPage(
    page: number
): Promise<CharacterListResponse | null> {
    const maxRetries = 3;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const res = await fetch(
                `https://rickandmortyapi.com/api/character?page=${page}`,
                {
                    cache: "force-cache",
                }
            );

            if (!res.ok) {
                throw new Error(`Respuesta no válida en la página ${page}`);
            }

            const data: CharacterListResponse = await res.json();
            return data;
        } catch (error) {
            console.warn(
                `Intento ${attempt} fallido al cargar la página ${page}`
            );

            if (attempt < maxRetries) {
                await sleep(1000);
            }
        }
    }

    console.warn(
        `No se pudo cargar la página ${page}. Se continuará con las demás.`
    );

    return null;
}

async function getAllCharacters(): Promise<Character[]> {
    const firstData = await fetchCharactersPage(1);

    if (!firstData) {
        throw new Error("No se pudo cargar la primera página de personajes");
    }

    const characters: Character[] = [...firstData.results];

    for (let page = 2; page <= firstData.info.pages; page++) {
        const data = await fetchCharactersPage(page);

        if (data) {
            characters.push(...data.results);
        }
    }

    return characters;
}

export default async function RickAndMortyPage() {
    const characters = await getAllCharacters();

    return (
        <main className="p-8">
            <div className="max-w-7xl mx-auto">
                <section className="text-center mb-4">
                    <h1 className="text-5xl font-bold text-white mb-4">
                        Rick and Morty Characters
                    </h1>

                    <p className="text-green-100 text-lg max-w-3xl mx-auto">
                        Aplicación desarrollada con Next.js App Router, rutas estáticas,
                        rutas dinámicas, búsqueda CSR, caché forzado e ISR.
                    </p>
                </section>

                <CharacterSearch />

                <section>
                    <div className="flex flex-col md:flex-row justify-between items-center m-8 gap-4">
                        <h2 className="text-3xl font-bold text-white">
                            Lista de personajes SSG
                        </h2>

                        <span className="text-green-300 font-semibold">
                            Total cargado: {characters.length}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {characters.map((character) => (
                            <Link
                                key={character.id}
                                href={`/rick-and-morty/${character.id}`}
                                className="group"
                            >
                                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition">
                                    <Image
                                        width={300}
                                        height={300}
                                        src={character.image}
                                        alt={character.name}
                                        className="w-full h-60 object-cover"
                                        priority={false}
                                    />

                                    <div className="p-5">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition">
                                            {character.name}
                                        </h3>

                                        <p className="text-gray-600 mt-1">
                                            {character.species} - {character.gender}
                                        </p>

                                        <div className="flex justify-between items-center mt-4">
                                            <span className="text-sm bg-black text-white px-3 py-1 rounded-full">
                                                {character.status}
                                            </span>

                                            <span className="text-sm text-gray-500">
                                                #{character.id}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}