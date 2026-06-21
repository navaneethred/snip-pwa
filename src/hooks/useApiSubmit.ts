import { useState, useCallback } from 'react';
import { FormData, ApiResponse } from '../types';
import { submitLink } from '../utils/api';

export const useApiSubmit = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (data: FormData): Promise<ApiResponse | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await submitLink(data);
      setResponse(result);

      if (!result.success) {
        setError(result.message);
      }
      return result;
    } catch (err) {
      setError('An unexpected error occurred');
      console.error(err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResponse(null);
    setError(null);
  }, []);

  return {
    submit,
    isLoading,
    response,
    error,
    reset,
  };
};