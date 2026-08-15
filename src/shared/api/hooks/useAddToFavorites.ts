import { useState, useCallback } from 'react';

type AddToFavoritesResponse = {
    result: boolean;
};

export const useAddToFavorites = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const addToFavorites = useCallback(async (movieId: number | string): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const formData = new URLSearchParams();
            formData.append('id', String(movieId));

            const response = await fetch('https://cinemaguide.skillbox.cc/favorites', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 401) {
                    setError('Необходима авторизация');
                    return false;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: AddToFavoritesResponse = await response.json();
            return data.result === true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при добавлении в избранное';
            setError(errorMessage);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return { addToFavorites, loading, error };
};

