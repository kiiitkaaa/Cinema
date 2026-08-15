import { useState, useRef, useEffect } from 'react';
import styles from './Header.module.scss';
import {Link, NavLink, useLocation} from "react-router-dom";
import { useSearchMovies } from '../../shared/api/hooks/useSearchMovies.ts';
import SearchDropdown from '../SearchDropdown/SearchDropdown';
import * as React from "react";
import AuthModal from "../AuthModal/AuthModal.tsx";
import { useGetProfile } from '../../shared/api/hooks/useGetProfile.ts';

const Header = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const location = useLocation();
    const { movies, loading } = useSearchMovies(searchQuery, isDropdownOpen);
    const { profile, refetch: refetchProfile } = useGetProfile();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (location.pathname.startsWith('/movie/')) {
            setSearchQuery('');
            setIsDropdownOpen(false);
            setIsMobileSearchOpen(false);
        }
    }, [location.pathname]);

    useEffect(() => {
        const handleLogout = () => {
            void refetchProfile();
        };

        const handleLogin = () => {
            void refetchProfile();
        };

        window.addEventListener('logout', handleLogout);
        window.addEventListener('login', handleLogin);
        return () => {
            window.removeEventListener('logout', handleLogout);
            window.removeEventListener('login', handleLogin);
        };
    }, [refetchProfile]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        setIsDropdownOpen(value.length > 0);
    };

    const handleInputBlur = () => {
        setTimeout(() => {
            if (searchQuery.length > 0 && !location.pathname.startsWith('/movie/')) {
                setIsDropdownOpen(true);
            }
        }, 200);
    };

    const handleInputFocus = () => {
        if (searchQuery.length > 0) {
            setIsDropdownOpen(true);
        }
    };

    const handleClearClick = () => {
        setSearchQuery('');
        if (isMobileSearchOpen) {
            setIsMobileSearchOpen(false);
        }
    }

    const handleCloseMobileSearch = () => {
        setSearchQuery('');
        setIsMobileSearchOpen(false);
        setIsDropdownOpen(false);
    }

    const handleMobileSearchClick = () => {
        setIsMobileSearchOpen(true);
    }

    const handleMobilePersonaClick = () => {
        if (profile) {
        } else {
            setIsAuthModalOpen(true);
        }
    }

    return (
        <>
            {isMobileSearchOpen && (
                <div className={styles.overlay} onClick={handleCloseMobileSearch} />
            )}
            <header className={styles.header}>
                <div className={`${styles.headerContent} ${isMobileSearchOpen ? styles.hidden : ''}`}>
                    <Link to={'/'} className={styles.logo}>
                        <img src="/logo/logo.svg" alt="Logo"/>
                    </Link>
                    <nav className={styles.navigation}>
                        <NavLink
                            to={'/'}
                            className={({isActive}) => isActive ? styles.activeNavItem : styles.navItem}
                        >
                            Главная
                        </NavLink>
                        <NavLink
                            to={'/genres'}
                            className={({isActive}) => isActive ? styles.activeNavItem : styles.navItem}
                        >
                            Жанры
                        </NavLink>
                    </nav>
                    <div className={styles.search} ref={searchRef}>
                        <img src="/search.svg" alt="S" className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder={'Поиск'}
                            className={styles.input}
                            value={searchQuery}
                            onChange={handleInputChange}
                            onFocus={handleInputFocus}
                            onBlur={handleInputBlur}
                        />
                        {searchQuery && <img src="/cross.svg" alt="X" className={styles.crossIcon} onClick={handleClearClick} />}
                        {isDropdownOpen && (
                            <SearchDropdown
                                movies={movies}
                                isLoading={loading}
                                onClose={() => setIsDropdownOpen(false)}
                            />
                        )}
                    </div>
                    {profile ? (
                        <NavLink
                            to={'/profile'}
                            className={({isActive}) => `${isActive ? styles.activeNavItem : styles.navItem} ${styles.userNameLink}`}
                        >
                            {profile.name}
                        </NavLink>
                    ) : (
                        <div className={styles.auth} onClick={() => setIsAuthModalOpen(true)}>Войти</div>
                    )}
                    <div className={styles.mobileContent}>
                        <div className={styles.elements}>
                            <Link to={'/genres'} className={styles.element}>
                                <img src="/header/menu.svg" alt=""/>
                            </Link>
                            <div className={styles.element} onClick={handleMobileSearchClick}>
                                <img src="/header/search_white.svg" alt=""/>
                            </div>
                            {profile ? (
                                <Link to={'/profile'} className={styles.element}>
                                    <img src="/auth/person_white.svg" alt=""/>
                                </Link>
                            ) : (
                                <div className={styles.element} onClick={handleMobilePersonaClick}>
                                    <img src="/auth/person_white.svg" alt=""/>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {isMobileSearchOpen && (
                    <div className={styles.mobileSearchWrapper} ref={searchRef}>
                        <div className={styles.search}>
                            <img src="/search.svg" alt="S" className={styles.searchIcon} />
                            <input
                                type="text"
                                placeholder={'Поиск'}
                                className={styles.input}
                                value={searchQuery}
                                onChange={handleInputChange}
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                                autoFocus
                            />
                            <img src="/cross.svg" alt="X" className={styles.crossIcon} onClick={handleCloseMobileSearch} />
                            {isDropdownOpen && (
                                <SearchDropdown
                                    movies={movies}
                                    isLoading={loading}
                                    onClose={() => setIsDropdownOpen(false)}
                                />
                            )}
                        </div>
                    </div>
                )}
            {isAuthModalOpen && <AuthModal onClose={() => setIsAuthModalOpen(false)} onLoginSuccess={refetchProfile} />}
            </header>
        </>
    );
};

export default Header;