"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Character, CharacterListResponse } from "../../../types/rick-and-morty";
import { IoSearchOutline } from "react-icons/io5";

export default function CharacterSearch() {
    const [name, setName] = useState("");
    const [status, setStatus] = useState("");
    const [type, setType] = useState("");
    const [gender, setGender] = useState("");
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("Realiza una búsqueda por nombre, estado, tipo o género.");

    useEffect(() => {
        const hasFilters = name || status || type || gender;

        if (!hasFilters) {
            setCharacters([]);
            setMessage("Realiza una búsqueda por nombre, estado, tipo o género.");
            return;
        }

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setMessage("");

                const params = new URLSearchParams();

                if (name) params.append("name", name);
                if (status) params.append("status", status);
                if (type) params.append("type", type);
                if (gender) params.append("gender", gender);

                const res = await fetch(
                    `https://rickandmortyapi.com/api/character/?${params.toString()}`
                );

                if (!res.ok) {
                    setCharacters([]);
                    setMessage("No se encontraron personajes con esos filtros.");
                    return;
                }

                const data: CharacterListResponse = await res.json();
                setCharacters(data.results);
            } catch (error) {
                setCharacters([]);
                setMessage("Ocurrió un error al buscar personajes.");
            } finally {
                setLoading(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [name, status, type, gender]);

    return (
        <section className="mt-16">
            <div className="bg-white/10 border border-green-400/20 rounded-2xl p-6 shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-2">
                    <IoSearchOutline className="inline-block mr-2" />
                    Búsqueda en tiempo real CSR
                </h2>

                <p className="text-green-100 mb-6">
                    Filtra personajes usando Client Side Rendering con hooks useState y useEffect.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Buscar por nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="p-3 rounded-lg bg-black/40 border border-green-400/30 text-white placeholder:text-gray-400 outline-none focus:border-green-400"
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="p-3 rounded-lg bg-black/40 border border-green-400/30 text-white outline-none focus:border-green-400"
                    >
                        <option value="">Estado</option>
                        <option value="alive">Alive</option>
                        <option value="dead">Dead</option>
                        <option value="unknown">Unknown</option>
                    </select>

                    <input
                        type="text"
                        placeholder="Tipo"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="p-3 rounded-lg bg-black/40 border border-green-400/30 text-white placeholder:text-gray-400 outline-none focus:border-green-400"
                    />

                    <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="p-3 rounded-lg bg-black/40 border border-green-400/30 text-white outline-none focus:border-green-400"
                    >
                        <option value="">Género</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="genderless">Genderless</option>
                        <option value="unknown">Unknown</option>
                    </select>
                </div>

                {loading && (
                    <p className="text-green-300 font-semibold">
                        Buscando personajes...
                    </p>
                )}

                {!loading && message && (
                    <p className="text-gray-300">
                        {message}
                    </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                    {characters.map((character) => (
                        <Link
                            key={character.id}
                            href={`/rick-and-morty/${character.id}`}
                            className="group"
                        >
                            <div className="bg-black/50 border border-green-400/20 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
                                <Image
                                    width={300}
                                    height={300}
                                    src={character.image}
                                    alt={character.name}
                                    className="w-full h-56 object-cover"
                                    priority={false}
                                />

                                <div className="p-4">
                                    <h3 className="text-xl font-bold text-white group-hover:text-green-300 transition">
                                        {character.name}
                                    </h3>

                                    <p className="text-sm text-gray-300">
                                        {character.species} - {character.gender}
                                    </p>

                                    <span className="inline-block mt-3 text-xs bg-green-400 text-black font-bold px-3 py-1 rounded-full">
                                        {character.status}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}