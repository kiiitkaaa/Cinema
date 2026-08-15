import styles from './Profile.module.scss';
import { useGetProfile } from '../../shared/api/hooks/useGetProfile.ts';
import { useLogout } from '../../shared/api/hooks/useLogout.ts';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useGetFavorites } from '../../shared/api/hooks/useGetFavorites.ts';
import { useRemoveFromFavorites } from '../../shared/api/hooks/useRemoveFromFavorites.ts';
import MovieCard from '../../components/MovieCard/MovieCard.tsx';
import Button from "../../shared/ui/Button/Button.tsx";

const Profile = () => {
    const { profile, loading, error, refetch } = useGetProfile();
    const { logout } = useLogout();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'favorites' | 'settings'>('favorites');
    const { movies: favorites, loading: favoritesLoading, refetch: refetchFavorites } = useGetFavorites();
    const { removeFromFavorites } = useRemoveFromFavorites();

    const handleLogout = async () => {
        const success = await logout();
        if (success) {
            await refetch();
            window.dispatchEvent(new Event('logout'));
            navigate('/');
        }
    };

    const handleRemoveFromFavorites = async (movieId: number) => {
        const success = await removeFromFavorites(movieId);
        if (success) {
            await refetchFavorites();
        }
    };

    if (loading) {
        return <div className={styles.profile}>Загрузка...</div>;
    }

    if (error || !profile) {
        return <div className={styles.profile}>Ошибка загрузки профиля</div>;
    }

    return (
        <div className={styles.profile}>
            <div className={styles.title}>Мой аккаунт</div>
            <div className={styles.tabs}>
                <div 
                    className={`${styles.tab} ${activeTab === 'favorites' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('favorites')}
                >
                    <img src="/like.svg" alt=""/>
                    <span className={styles.tabTextDesktop}>Избранные фильмы</span>
                    <span className={styles.tabTextMobile}>Избранное</span>
                </div>
                <div 
                    className={`${styles.tab} ${activeTab === 'settings' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('settings')}
                >
                    <img src="/auth/person_white.svg" alt=""/>
                    <span className={styles.tabTextDesktop}>Настройки аккаунта</span>
                    <span className={styles.tabTextMobile}>Настройки</span>
                </div>
            </div>
            <div className={styles.content}>
                {activeTab === 'favorites' && (
                    <>
                        {favoritesLoading ? (
                            <div>Загрузка...</div>
                        ) : favorites.length === 0 ? (
                            <div className={styles.emptyState}>У вас пока нет избранных фильмов</div>
                        ) : (
                            <div className={styles.favoritesGrid}>
                                {favorites.map((movie) => (
                                    <MovieCard
                                        key={movie.id}
                                        movie={movie}
                                        type="favorites"
                                        onRemove={handleRemoveFromFavorites}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
                {activeTab === 'settings' && (
                    <div className={styles.settings}>
                        <div className={styles.info}>
                            <div className={styles.circle}>
                                {profile.name[0]}{profile.surname[0]}
                            </div>
                            <div className={styles.infoStrings}>
                                <div className={styles.topString}>Имя Фамилия</div>
                                <div className={styles.bottomString}>{profile.name} {profile.surname}</div>
                            </div>
                        </div>
                        <div className={styles.info}>
                            <div className={styles.circle}>
                                <img src="/auth/email_white.svg" alt=""/>
                            </div>
                            <div className={styles.infoStrings}>
                                <div className={styles.topString}>Электронная почта</div>
                                <div className={styles.bottomString}>{profile.email}</div>
                            </div>
                        </div>
                        <div className={styles.logout}>
                            <Button size={'large'} fill={'hovered'} onClick={handleLogout}>Выйти из аккаунта</Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;

