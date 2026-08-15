import { useState, useEffect, useCallback, useRef } from 'react';
import { type Movie } from '../../types/movie.ts';

export const useGetMovieById = (movieId: number | string) => {
    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchMovie = useCallback(async () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        
        abortControllerRef.current = new AbortController();
        
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`https://cinemaguide.skillbox.cc/movie/${movieId}`, {
                signal: abortControllerRef.current.signal
            });
            
            if (!response.ok) {
                console.error(`HTTP error! status: ${response.status}`);
                return;
            }
            
            const data: Movie = await response.json();
            setMovie(data);
        } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
                return;
            }
            setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке фильма');
        } finally {
            setLoading(false);
        }
    }, [movieId]);

    useEffect(() => {
        void fetchMovie();
        
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchMovie]);

    return { movie, loading, error, refetch: fetchMovie };
};

