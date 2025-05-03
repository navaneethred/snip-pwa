import { FormData, ApiResponse } from '../types';

export const submitLink = async (data: FormData): Promise<ApiResponse> => {
  try {
    // This is a placeholder API endpoint - replace with your actual endpoint
    const response = await fetch('https://api.example.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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