import { useState, useCallback } from 'react';

type RegisterParams = {
    email: string;
    password: string;
    name: string;
    surname: string;
};

type RegisterResponse = {
    result?: boolean;
    success?: boolean;
};

type RegisterErrorResponse = {
    error: string;
};

export const useRegister = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const register = useCallback(async (params: RegisterParams): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const formData = new URLSearchParams();
            formData.append('email', params.email);
            formData.append('password', params.password);
            formData.append('name', params.name);
            formData.append('surname', params.surname);

            const response = await fetch('https://cinemaguide.skillbox.cc/user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
                credentials: 'include',
            });

            if (!response.ok) {
                if (response.status === 400) {
                    const errorData: RegisterErrorResponse = await response.json().catch(() => ({ error: 'Ошибка при регистрации' }));
                    setError(errorData.error || 'Ошибка при регистрации. Такой пользователь уже существует либо ошибка в передаваемых параметрах.');
                    return false;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: RegisterResponse = await response.json();
            return data.result === true || data.success === true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при регистрации';
            setError(errorMessage);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return { register, loading, error };
};

