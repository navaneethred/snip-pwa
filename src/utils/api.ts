import { FormData, ApiResponse } from '../types';

export const submitLink = async (data: FormData): Promise<ApiResponse> => {
  try {
    const response = await fetch(import.meta.env.VITE_REACT_APP_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': import.meta.env.VITE_REACT_APP_API_KEY,
      },
      body: JSON.stringify(data),
    });

    return await response.json();
  } catch (error) {
    console.error('API error:', error);
    return {
      success: false,
      message: 'Failed to submit. Please try again.',
    };
  }
};
