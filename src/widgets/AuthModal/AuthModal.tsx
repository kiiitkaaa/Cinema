import styles from './AuthModal.module.scss';
import Input from "../../shared/ui/Input/Input.tsx";
import Button from "../../shared/ui/Button/Button.tsx";
import {useState, useEffect, useCallback} from "react";
import type {FormEvent} from "react";
import {useLogin} from "../../shared/api/hooks/useLogin.ts";
import {useRegister} from "../../shared/api/hooks/useRegister.ts";

type AuthModalProps = {
    onClose: () => void;
    onLoginSuccess?: () => void;
}

const AuthModal = ({onClose, onLoginSuccess}: AuthModalProps) => {
    const [isRegisterState, setIsRegisterState] = useState<boolean>(false);
    const [registerSuccess, setRegisterSuccess] = useState<boolean>(false);
    const [savedEmail, setSavedEmail] = useState<string>('');
    const [savedPassword, setSavedPassword] = useState<string>('');

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    const handleLoginSuccess = async () => {
        onLoginSuccess?.();
        onClose();
    };

    const handleRegisterSuccess = useCallback((email: string, password: string) => {
        setSavedEmail(email);
        setSavedPassword(password);
        setRegisterSuccess(true);
    }, []);

    const handleSwitchToLogin = () => {
        setRegisterSuccess(false);
        setIsRegisterState(false);
    };

    const handleSwitchToRegister = () => {
        setRegisterSuccess(false);
        setIsRegisterState(true);
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.auth} onClick={(e) => e.stopPropagation()}>
                <img src="/logo/logo_black.svg" alt="маруся"/>
                {
                    isRegisterState ?
                        (<Register key="register" onClick={handleSwitchToLogin} onSuccess={handleRegisterSuccess} isSuccess={registerSuccess}/>) :
                        (<Login key="login" onClick={handleSwitchToRegister} onSuccess={handleLoginSuccess} initialEmail={savedEmail} initialPassword={savedPassword} />)}
                <div className={styles.closeButton} onClick={onClose}><img src="/cross_black.svg" alt=""/></div>
            </div>
        </div>
    );
};

const Login = ({onClick, onSuccess, initialEmail = '', initialPassword = ''}: {onClick: () => void; onSuccess: () => void; initialEmail?: string; initialPassword?: string}) => {
    const [email, setEmail] = useState(initialEmail);
    const [password, setPassword] = useState(initialPassword);
    const [touched, setTouched] = useState(false);
    const {login, loading, error} = useLogin();

    useEffect(() => {
        if (initialEmail) {
            setEmail(initialEmail);
        }
        if (initialPassword) {
            setPassword(initialPassword);
        }
    }, [initialEmail, initialPassword]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setTouched(true);
        
        if (!email || !password) {
            return;
        }
        
        const success = await login({email, password});
        if (success) {
            onSuccess();
        }
    };

    return (
        <form className={styles.authForm} onSubmit={handleSubmit}>
            <div className={styles.inputFields}>
                <Input 
                    imgPath={'/auth/email.svg'} 
                    placeholder={'Электронная почта'} 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    invalid={touched && !email}
                    required
                />
                <Input 
                    imgPath={'/auth/password.svg'} 
                    placeholder={'Пароль'} 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    invalid={touched && !password}
                    required
                />
            </div>
            {error && <div className={styles.error}>{error}</div>}
            <Button fill={'hovered'} type="submit" disabled={loading}>
                {loading ? 'Вход...' : 'Войти'}
            </Button>
            <div className={styles.redirectButton} onClick={onClick}>Регистрация</div>
        </form>
    )
}

const Register = ({onClick, onSuccess, isSuccess}: {onClick: () => void; onSuccess: (email: string, password: string) => void; isSuccess: boolean}) => {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [touched, setTouched] = useState(false);
    const {register, loading, error} = useRegister();

    useEffect(() => {
        if (isSuccess) {
            setEmail('');
            setName('');
            setSurname('');
            setPassword('');
            setConfirmPassword('');
            setTouched(false);
        }
    }, [isSuccess]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setTouched(true);

        if (!email || !name || !surname || !password || !confirmPassword) {
            return;
        }

        if (password !== confirmPassword) {
            return;
        }

        const success = await register({email, password, name, surname});
        if (success) {
            onSuccess(email, password);
        }
    };

    if (isSuccess) {
        return (
            <div className={styles.successMessage}>
                <div className={styles.successText}>Регистрация завершена</div>
                <div className={styles.successDesc}>Используйте вашу электронную почту для входа</div>
                <Button fill={'hovered'} onClick={onClick}>
                    Войти
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className={styles.register}>Регистрация</div>
            <form className={styles.authForm} onSubmit={handleSubmit} noValidate>
                <div className={styles.inputFields}>
                    <Input 
                        imgPath={'/auth/email.svg'} 
                        placeholder={'Электронная почта'} 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        invalid={touched && !email}
                    />
                    <Input 
                        imgPath={'/auth/person.svg'} 
                        placeholder={'Имя'} 
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        invalid={touched && !name}
                    />
                    <Input 
                        imgPath={'/auth/person.svg'} 
                        placeholder={'Фамилия'} 
                        type="text"
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                        invalid={touched && !surname}
                    />
                    <Input 
                        imgPath={'/auth/password.svg'} 
                        placeholder={'Пароль'} 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        invalid={touched && !password}
                    />
                    <Input 
                        imgPath={'/auth/password.svg'}  
                        placeholder={'Подтвердите пароль'}
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        invalid={touched && (!confirmPassword || password !== confirmPassword)}
                    />
                </div>
                {error && <div className={styles.error}>{error}</div>}
                <Button fill={'hovered'} type="submit" disabled={loading}>
                    {loading ? 'Регистрация...' : 'Создать аккаунт'}
                </Button>
                <div className={styles.redirectButton} onClick={onClick}>У меня есть пароль</div>
            </form>
        </>
    )
}

export default AuthModal;