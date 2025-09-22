"use client";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useAuthors } from "@/contexts/AuthorsContext";
import { useRouter } from "next/navigation";

type FormState = { name: string; birthDate: string; description: string; image: string };

export default function CreateAuthorPage() {
  const { add } = useAuthors();
  const router = useRouter();

  const [f, setF] = useState<FormState>({ name: "", birthDate: "", description: "", image: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [e.target.name]: e.target.value });

  // cuando se envia el formulario toca revisar que no mande vacio 
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (saving) return;            
    setSaving(true);
    setError(null);
    try {
     
      const payload = {
        name: f.name.trim(),
        birthDate: f.birthDate.trim(),
        description: f.description.trim(),
        image: f.image.trim(),
      };
      await add(payload);
      // redirigir a la lista de autores 
      router.push("/authors");
    } catch (err) {
      setError((err as Error).message || "No se pudo crear el autor.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="container mx-auto p-8 max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Crear autor</h1>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          name="name"
          value={f.name}
          onChange={onChange}
          placeholder="Nombre"
          className="w-full border p-2 rounded"
          required
        />

        <input
          name="birthDate"
          value={f.birthDate}
          onChange={onChange}
          type="date"                 
          placeholder="YYYY-MM-DD"
          className="w-full border p-2 rounded"
          required
        />
        {/* Los mil y un inputt */}
        <textarea
          name="description"
          value={f.description}
          onChange={onChange}
          placeholder="Descripción"
          className="w-full border p-2 rounded"
          required
        />

        <input
          name="image"
          value={f.image}
          onChange={onChange}
          placeholder="URL imagen"
          className="w-full border p-2 rounded"
          required
        />

        <button
          disabled={saving}
          className="bg-yellow-300 px-4 py-2 rounded hover:bg-yellow-400 disabled:opacity-60"
        >
          {saving ? "Guardando…" : "Crear"}
        </button>
      </form>
    </main>
  );
}
