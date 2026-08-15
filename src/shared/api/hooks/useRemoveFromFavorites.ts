import { useState, useCallback } from 'react';

type RemoveFromFavoritesResponse = {
    result: boolean;
};

export const useRemoveFromFavorites = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const removeFromFavorites = useCallback(async (movieId: number | string): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`https://cinemaguide.skillbox.cc/favorites/${movieId}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 401) {
                    setError('Необходима авторизация');
                    return false;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: RemoveFromFavoritesResponse = await response.json();
            return data.result === true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при удалении из избранного';
            setError(errorMessage);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return { removeFromFavorites, loading, error };
};

