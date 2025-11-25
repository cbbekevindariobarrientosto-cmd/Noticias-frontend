import axios from "axios";

const CHAT_API_URL = "http://localhost:4000/api/chat";

export interface ChatResponse {
  reply: string;
}

export const sendChatMessage = async (message: string): Promise<string> => {
  const res = await axios.post<ChatResponse>(CHAT_API_URL, { message });
  return res.data.reply;
};
