import { useState, useCallback } from 'react';

type LoginParams = {
    email: string;
    password: string;
};

type LoginResponse = {
    result: boolean;
};

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(async (params: LoginParams): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const formData = new URLSearchParams();
            formData.append('email', params.email);
            formData.append('password', params.password);

            const response = await fetch('https://cinemaguide.skillbox.cc/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 400) {
                    const errorData = await response.json().catch(() => ({}));
                    setError(errorData.error || 'Неверные авторизационные данные');
                    return false;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: LoginResponse = await response.json();
            return data.result === true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при входе';
            setError(errorMessage);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return { login, loading, error };
};

