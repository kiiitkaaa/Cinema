import { useState, useEffect, useCallback, useRef } from 'react';
import type { Movie } from '../../types/movie.ts';

export const useGetFavorites = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchFavorites = useCallback(async () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();

        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://cinemaguide.skillbox.cc/favorites', {
                signal: abortControllerRef.current.signal,
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 401) {
                    setMovies([]);
                    return;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: Movie[] = await response.json();
            setMovies(data);
        } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
                return;
            }
            setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке избранного');
            setMovies([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchFavorites();

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchFavorites]);

    return { movies, loading, error, refetch: fetchFavorites };
};

