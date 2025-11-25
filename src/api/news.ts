import axios from "axios";
import type { News } from "../types/news";

const API_URL = "http://localhost:4000/api/news";

export const getNews = async (): Promise<News[]> => {
  const response = await axios.get<News[]>(API_URL);
  return response.data;
};

export interface CreateNewsDTO {
  title: string;
  summary?: string;
  content?: string;
  image_url?: string;
  author?: string;
}

export const createNews = async (data: CreateNewsDTO): Promise<News> => {
  const response = await axios.post<News>(API_URL, data);
  return response.data;
};
