"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Author } from "@/types/Author";
import { listAuthors, createAuthor, updateAuthor, deleteAuthor, getAuthor } from "@/services/authorsService";

type Ctx = {
  authors: Author[];
  loading: boolean;
  error: string | null;
  add: (a: Omit<Author,"id">) => Promise<void>;
  edit: (id: number, a: Partial<Omit<Author,"id">>) => Promise<void>;
  remove: (id: number) => Promise<void>;
  byId: (id: number) => Promise<Author>;
};

const AuthorsContext = createContext<Ctx | null>(null);

export function AuthorsProvider({ children }: { children: React.ReactNode }) {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    (async () => {
      try { setAuthors(await listAuthors()); }
      catch (e) { setError((e as Error).message); }
      finally { setLoading(false); }
    })();
  }, []);
// realizar llamado de funciones de servicio aca para que lo podamos usar en cualquier parte de la app 
//y revisar que efectivamente se actualiza la lista de autores con la accion que se realiza
  const add = async (a: Omit<Author,"id">) => {
    const created = await createAuthor(a);
    setAuthors(v => [created, ...v]);
  };

  const edit = async (id: number, a: Partial<Omit<Author,"id">>) => {
    const updated = await updateAuthor(id, a);
    setAuthors(v => v.map(x => x.id === id ? updated : x));
  };

  const remove = async (id: number) => {
    await deleteAuthor(id);
    setAuthors(v => v.filter(x => x.id !== id));
  };

  const byId = async (id: number) => authors.find(a => a.id === id) ?? await getAuthor(id);

  return (
    <AuthorsContext.Provider value={{ authors, loading, error, add, edit, remove, byId }}>
      {children}
    </AuthorsContext.Provider>
  );
}

export function useAuthors() {
  const ctx = useContext(AuthorsContext);
  if (!ctx) throw new Error("useAuthors debe usarse dentro de AuthorsProvider");
  return ctx;
}
