import { useState, useEffect, useCallback, useRef } from 'react';
import { type Movie } from '../../types/movie.ts';

export const useGetMoviesByGenre = (genre: string, count: number = 1) => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchMovies = useCallback(async () => {
        if (!genre) {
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
                genre: genre,
                count: count.toString(),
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
            setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке фильмов');
        } finally {
            setLoading(false);
        }
    }, [genre, count]);

    useEffect(() => {
        void fetchMovies();

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchMovies]);

    return { movies, loading, error, refetch: fetchMovies };
};

