import { useState } from 'react';
import { FormData, ApiResponse } from '../types';
import { submitLink } from '../utils/api';

export const useApiSubmit = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await submitLink(data);
      setResponse(result);
      
      if (!result.success) {
        setError(result.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    submit,
    isLoading,
    response,
    error,
    reset: () => {
      setResponse(null);
      setError(null);
    },
  };
};