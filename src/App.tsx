import { useEffect, useState } from "react";
import type { News } from "./types/news";
import { getNews, createNews, type CreateNewsDTO } from "./api/news";
import ChatIA from "./components/ChatIA";

function App() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<CreateNewsDTO>({
    title: "",
    summary: "",
    content: "",
    image_url: "",
    author: "",
  });

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getNews();
      setNews(data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar las noticias");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    try {
      setError(null);
      await createNews(form);
      setForm({
        title: "",
        summary: "",
        content: "",
        image_url: "",
        author: "",
      });
      await loadNews();
    } catch (err) {
      console.error(err);
      setError("No se pudo crear la noticia");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg border border-slate-200">
          <h1 className="text-4xl font-extrabold text-blue-700 tracking-tight text-center my-6">Portal de noticias</h1>
          {/* Subtítulo eliminado como pediste */}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* FORMULARIO */}
        <section className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Crear nueva noticia</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="title"
                placeholder="Título"
                value={form.title}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
                required
              />
              <input
                name="summary"
                placeholder="Resumen"
                value={form.summary}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
              <input
                name="image_url"
                placeholder="URL de imagen"
                value={form.image_url}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
              <input
                name="author"
                placeholder="Autor"
                value={form.author}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>

            <textarea
              name="content"
              placeholder="Contenido"
              rows={4}
              value={form.content}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              Guardar noticia
            </button>
          </form>
        </section>

        {/* CONTENIDO PRINCIPAL + CHAT */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna de noticias */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Últimas noticias</h2>

            {loading && <p className="text-gray-600">Cargando noticias...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {news.length === 0 && !loading && (
              <p className="text-gray-500">No hay noticias aún.</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {news.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col"
                >
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-48 object-cover rounded-xl mb-3"
                    />
                  )}

                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>

                  {item.summary && (
                    <p className="text-gray-700 font-medium mb-1">
                      {item.summary}
                    </p>
                  )}

                  <p className="text-gray-600 flex-1">{item.content}</p>

                  <div className="text-sm text-gray-500 mt-3">
                    {item.author && <>Por {item.author} · </>}
                    {new Date(item.created_at).toLocaleString()}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Columna del Chat IA */}
          <div className="lg:col-span-1">
            <ChatIA />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
