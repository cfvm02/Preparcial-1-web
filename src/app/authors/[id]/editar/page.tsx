"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthors } from "@/contexts/AuthorsContext";

export default function EditAuthorPage() {
  const { id: idParam } = useParams<{ id: string }>();
  const id = Number(idParam);
  const router = useRouter();
  const { byId, edit } = useAuthors();

  const [f, setF] = useState({ name: "", birthDate: "", description: "", image: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const a = await byId(id);
        setF({ name: a.name, birthDate: a.birthDate, description: a.description, image: a.image });
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, byId]);
// Cuando se escriben los formularios toca actualizar el estado usar HTTMLInput algo visto en clase
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [e.target.name]: e.target.value });

// Lo que pasa una vez se enivia el formulario
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    try {
      await edit(id, f);
      router.push("/authors");
    } finally {
      setSaving(false);
    }
  };
  
  // Validaciones y estados de carga aca toca hacer los prints que salen una vez se actualiza los hooks
  if (!Number.isFinite(id)) return <div className="p-8 text-center text-red-600">Id inválido</div>;
  if (loading) return <div className="p-8 text-center">Cargando…</div>;
  if (notFound) return <div className="p-8 text-center text-red-600">Autor no encontrado.</div>;

  return (
    <main className="container mx-auto p-8 max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Editar autor</h1>
      {/* Formulario de edición */}
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="name" value={f.name} onChange={onChange} className="w-full border p-2 rounded" required />
        <input name="birthDate" value={f.birthDate} onChange={onChange} className="w-full border p-2 rounded" required />
        <textarea name="description" value={f.description} onChange={onChange} className="w-full border p-2 rounded" required />
        <input name="image" value={f.image} onChange={onChange} className="w-full border p-2 rounded" required />
        {/* Boton y print de carga */}
        <button disabled={saving} className="bg-yellow-300 px-4 py-2 rounded hover:bg-yellow-400 disabled:opacity-60">
          {saving ? "Guardando…" : "Guardar"}
        </button>
      </form>
    </main>
  );
}
