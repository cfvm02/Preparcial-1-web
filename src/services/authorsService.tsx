import { Author } from "@/types/Author";

const API = "http://127.0.0.1:8080/api/authors";

export async function listAuthors(): Promise<Author[]> {
  const r = await fetch(API, { cache: "no-store" });
  if (!r.ok) throw new Error("Error listando autores");
  return r.json();
}

export async function getAuthor(id: number): Promise<Author> {
  const r = await fetch(`${API}/${id}`, { cache: "no-store" });
  if (!r.ok) throw new Error("Autor no encontrado");
  return r.json();
}

export async function createAuthor(a: Omit<Author,"id">): Promise<Author> {
  const r = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(a),
  });
  if (!r.ok) throw new Error("No se pudo crear");
  return r.json();
}

export async function updateAuthor(id: number, a: Partial<Omit<Author,"id">>): Promise<Author> {
  const r = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...a }),
  });
  if (!r.ok) throw new Error("No se pudo actualizar");
  return r.json();
}

export async function deleteAuthor(id: number): Promise<void> {
  const r = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error("No se pudo eliminar");
}
