"use client";
import Link from "next/link";
import Image from "next/image";
import { useAuthors } from "@/contexts/AuthorsContext";

export default function AuthorsPage() {
  const { authors, loading, error, remove } = useAuthors();

  if (loading) return <div className="p-8 text-center">Cargando…</div>;
  if (error)   return <div className="p-8 text-center text-red-600">{error}</div>;

  //cuando se elimina el autor sale una notificacion en el navegador
  const onDelete = async (id: number) => {
    if (!confirm("¿Eliminar este autor?")) return;
    await remove(id);
  };
 // logica para cada autor debe incluir info general del autor pero los botones de editar y borrar
  return (
    <main className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Autores</h1>
        <Link
          href="/authors/crear"
          className="bg-yellow-300 px-3 py-2 rounded hover:bg-yellow-400"
        >
          Crear autor
        </Link>
      </div>

      <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {authors.map((a) => {
          const src = a.image?.trim() || "/placeholder.png";
          return (
            <li key={a.id} className="border rounded p-4 space-y-2">
              <Image
                src={src}
                alt={a.name || "Autor"}
                width={800}
                height={400}
                className="w-full h-40 object-cover rounded"
                unoptimized    
                priority={false}
              />

              <h2 className="text-lg font-semibold">{a.name}</h2>
              <p className="text-gray-600">{a.description}</p>
              <p className="text-sm text-gray-500">Nació: {a.birthDate}</p>

              <div className="flex gap-2 pt-2">
                <Link
                  href={`/authors/${a.id}/editar`}
                  className="px-3 py-1 border rounded"
                >
                  Editar
                </Link>
                <button
                  onClick={() => onDelete(a.id)}
                  className="px-3 py-1 border rounded text-red-600"
                >
                  Eliminar
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
