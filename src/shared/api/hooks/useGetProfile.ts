import { useState, useEffect, useCallback, useRef } from 'react';

type Profile = {
    name: string;
    surname: string;
    email: string;
};

export const useGetProfile = () => {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchProfile = useCallback(async () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();

        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://cinemaguide.skillbox.cc/profile', {
                signal: abortControllerRef.current.signal,
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 401) {
                    setProfile(null);
                    return;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: Profile = await response.json();
            setProfile(data);
        } catch (err) {
            if (err instanceof Error && err.name === 'AbortError') {
                return;
            }
            setProfile(null);
            setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке профиля');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchProfile();

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchProfile]);

    return { profile, loading, error, refetch: fetchProfile };
};

