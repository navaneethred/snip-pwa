import { FormData, ApiResponse } from '../types';

export const submitLink = async (data: FormData): Promise<ApiResponse> => {
  try {
    // This is a placeholder API endpoint - replace with your actual endpoint
    const response = await fetch(import.meta.env.VITE_REACT_APP_API_URL, {
      method: 'POST',
      mode: 'no-cors',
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
