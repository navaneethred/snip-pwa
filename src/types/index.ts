export interface Category {
  id: string;
  name: string;
}

export interface FormData {
  link: string;
  categories: string[];
}

export interface ApiResponse {
  success: boolean;
  message: string;
}