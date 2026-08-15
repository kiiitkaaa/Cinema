import { useState, useEffect, useCallback, useRef } from 'react';

export const useGetGenres = () => {
    const [genres, setGenres] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchGenres = useCallback(async () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();

        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://cinemaguide.skillbox.cc/movie/genres', {
                signal: abortControllerRef.current.signal
            });

            if (!response.ok) {
                console.error(`HTTP error! status: ${response.status}`);
            }

            const data: string[] = await response.json();
            setGenres(data);
        } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
                return;
            }
            setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке жанров');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchGenres();

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchGenres]);

    return { genres, loading, error, refetch: fetchGenres };
};

