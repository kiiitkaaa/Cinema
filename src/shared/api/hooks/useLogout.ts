import { useState, useCallback } from 'react';

type LogoutResponse = {
    result: boolean;
};

export const useLogout = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const logout = useCallback(async (): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch('https://cinemaguide.skillbox.cc/auth/logout', {
                method: 'GET',
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: LogoutResponse = await response.json();
            return data.result === true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при выходе';
            setError(errorMessage);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return { logout, loading, error };
};

