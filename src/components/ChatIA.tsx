import { useState } from "react";
import { sendChatMessage } from "../api/chat";

interface ChatMessage {
  from: "user" | "bot";
  text: string;
}

const ChatIA: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");

    // agregamos mensaje del usuario
    setMessages((prev) => [...prev, { from: "user", text: userText }]);

    try {
      setLoading(true);
      const reply = await sendChatMessage(userText);
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Ocurrió un error al contactar la IA." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border rounded-2xl shadow p-4 flex flex-col h-[420px]">
      <h2 className="text-lg font-semibold mb-2">Chat IA – Asistente de noticias</h2>

      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg p-2 mb-3 space-y-2 text-sm">
        {messages.length === 0 && (
          <p className="text-gray-500">
            Haz una pregunta sobre las noticias o cualquier duda que tengas.
          </p>
        )}

        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${
              m.from === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-3 py-2 rounded-xl max-w-[80%] ${
                m.from === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-900 rounded-bl-none"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
          placeholder="Escribe tu pregunta..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Enviando..." : "Enviar"}
        </button>
      </form>
    </div>
  );
};

export default ChatIA;
