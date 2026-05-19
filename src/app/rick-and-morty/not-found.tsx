import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-white p-8">
            <h1 className="text-7xl font-bold text-green-400 mb-4">
                404
            </h1>

            <h2 className="text-3xl font-semibold mb-4">
                Personaje no encontrado
            </h2>

            <p className="text-gray-300 text-center max-w-xl mb-8">
                El personaje que estás buscando no existe en la API de Rick and Morty.
            </p>

            <Link
                href="/rick-and-morty"
                className="bg-green-400 hover:bg-green-500 text-black font-bold px-6 py-3 rounded-lg transition"
            >
                Volver a Rick and Morty
            </Link>
        </div>
    );
}