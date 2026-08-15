import { useState, useEffect, useCallback, useRef } from 'react';
import { type Movie } from '../../types/movie.ts';

export const useSearchMovies = (searchQuery: string, enabled: boolean = true) => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const searchMovies = useCallback(async (query: string) => {
        if (!query.trim() || !enabled) {
            setMovies([]);
            setLoading(false);
            return;
        }

        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();

        try {
            setLoading(true);
            setError(null);
            const params = new URLSearchParams({
                title: query,
                count: '5',
            });
            const response = await fetch(`https://cinemaguide.skillbox.cc/movie?${params.toString()}`, {
                signal: abortControllerRef.current.signal
            });

            if (!response.ok) {
                console.error(`HTTP error! status: ${response.status}`);
                return;
            }

            const data: Movie[] = await response.json();
            setMovies(data);
        } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
                return;
            }
            setError(err instanceof Error ? err.message : 'Произошла ошибка при поиске');
        } finally {
            setLoading(false);
        }
    }, [enabled]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            void searchMovies(searchQuery);
        }, 300);

        return () => {
            clearTimeout(timeoutId);
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [searchQuery, searchMovies]);

    return { movies, loading, error };
};

