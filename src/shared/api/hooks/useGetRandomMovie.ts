import { useState, useEffect, useCallback, useRef } from 'react';
import { type Movie } from '../../types/movie.ts';

export const useGetRandomMovie = () => {
    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchMovieInternal = useCallback(async (maxAttempts = 5, attempt = 1) => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        
        abortControllerRef.current = new AbortController();
        
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://cinemaguide.skillbox.cc/movie/random', {
                signal: abortControllerRef.current.signal
            });
            
            if (!response.ok) {
                console.error(`HTTP error! status: ${response.status}`);
                return;
            }
            
            const data: Movie = await response.json();
            
            if ((data.backdropUrl === null || data.backdropUrl === '') && attempt < maxAttempts) {
                void fetchMovieInternal(maxAttempts, attempt + 1);
                return;
            }
            
            setMovie(data);
        } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
                return;
            }
            setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке фильма');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchMovie = useCallback(() => {
        void fetchMovieInternal();
    }, [fetchMovieInternal]);

    useEffect(() => {
        void fetchMovieInternal();
        
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchMovieInternal]);

    return { movie, loading, error, refetch: fetchMovie };
};