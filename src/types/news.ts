export interface News {
  id: number;
  title: string;
  summary: string | null;
  content: string | null;
  image_url: string | null;
  author: string | null;
  created_at: string;   // viene como string desde la API
}
