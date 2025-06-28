export interface Category {
  id: string;
  name: string;
}

export interface FormData {
  url: string;
  categories: string[];
  rotate: boolean;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}