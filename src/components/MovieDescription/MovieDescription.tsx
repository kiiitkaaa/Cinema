import styles from "../MovieDescription/MovieDescription.module.scss";
import Rating from "../../shared/ui/Rating/Rating.tsx";
import {formatRuntime} from "../../shared/utils/formatRuntime.ts";
import Button from "../../shared/ui/Button/Button.tsx";
import {type Movie} from "../../shared/types/movie.ts";
import {useEffect, useRef, useState} from "react";
import {useNavigate} from "react-router-dom";
import TrailerModal from "../../widgets/TrailerModal/TrailerModal.tsx";
import {getGenreNameRu} from "../../shared/utils/getGenreNameRu.ts";
import { useAddToFavorites } from "../../shared/api/hooks/useAddToFavorites.ts";
import { useGetFavorites } from "../../shared/api/hooks/useGetFavorites.ts";
import { useRemoveFromFavorites } from "../../shared/api/hooks/useRemoveFromFavorites.ts";
import { useGetProfile } from "../../shared/api/hooks/useGetProfile.ts";
import AuthModal from "../../widgets/AuthModal/AuthModal.tsx";
import MovieDescriptionSkeleton from "./Skeleton/MovieDescriptionSkeleton.tsx";
import * as React from "react";

type MovieDescriptionProps = {
    movie: Movie | null;
    fullButtons?: boolean;
    loading?: boolean;
    refetch?: () => void;
}

const MovieDescription = ({movie, fullButtons, loading, refetch}: MovieDescriptionProps) => {
    const [isPlotExpanded, setIsPlotExpanded] = useState(false);
    const [shouldShowExpandButton, setShouldShowExpandButton] = useState(false);
    const [isTrailerModalOpen, setIsTrailerModalOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mobileGenre, setMobileGenre] = useState<string>('');
    const plotRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const { addToFavorites, loading: addingToFavorites } = useAddToFavorites();
    const { removeFromFavorites, loading: removingFromFavorites } = useRemoveFromFavorites();
    const { movies: favorites, refetch: refetchFavorites } = useGetFavorites();
    const { profile, refetch: refetchProfile } = useGetProfile();

    useEffect(() => {
        setIsPlotExpanded(false);
        if (movie?.genres && movie.genres.length > 0) {
            const randomIndex = Math.floor(Math.random() * movie.genres.length);
            setMobileGenre(getGenreNameRu(movie.genres[randomIndex]));
        }
    }, [movie?.id, movie?.genres]);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 480);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    const isInFavorites = movie ? favorites.some(fav => fav.id === movie.id) : false;

    useEffect(() => {
        const pendingMovieId = localStorage.getItem('pendingFavoriteMovieId');
        if (pendingMovieId && profile) {
            const movieId = parseInt(pendingMovieId, 10);
            const addPendingFavorite = async () => {
                const isAlreadyInFavorites = favorites.some(fav => fav.id === movieId);
                if (!isAlreadyInFavorites) {
                    await addToFavorites(movieId);
                    await refetchFavorites();
                }
                localStorage.removeItem('pendingFavoriteMovieId');
            };
            addPendingFavorite();
        }
    }, [profile]);

    useEffect(() => {
        if (plotRef.current && !isPlotExpanded) {
            const element = plotRef.current;
            const isOverflowing = element.scrollHeight > element.clientHeight;
            setShouldShowExpandButton(isOverflowing);
        } else {
            setShouldShowExpandButton(false);
        }
    }, [movie?.plot, isPlotExpanded]);

    if (loading || !movie) {
        return <MovieDescriptionSkeleton fullButtons={fullButtons} />;
    }

    const displayGenre = isMobile && mobileGenre 
        ? mobileGenre 
        : movie.genres.map(genre => getGenreNameRu(genre)).join(', ');

    const handleReroll = () => {
        refetch?.();
    };

    const togglePlot = () => {
        setIsPlotExpanded(!isPlotExpanded);
    };

    const handleAboutButtonClick = () => {
        navigate(`/movie/${movie.id}`)
    }

    const handleTrailerClick = () => {
        setIsTrailerModalOpen(true);
    };

    const handleToggleFavorites = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!profile) {
            if (movie && !isInFavorites) {
                localStorage.setItem('pendingFavoriteMovieId', movie.id.toString());
            }
            setIsAuthModalOpen(true);
            return;
        }
        if (movie) {
            if (isInFavorites) {
                await removeFromFavorites(movie.id);
            } else {
                await addToFavorites(movie.id);
            }
            await refetchFavorites();
        }
    };

    const handleAuthSuccess = async () => {
        await refetchProfile();
        await new Promise(resolve => setTimeout(resolve, 100));
        window.dispatchEvent(new Event('login'));
    };

    return (
        <div className={styles.random}>
            <div className={styles.info}>
                <div className={styles.infoHeader}>
                    <Rating type={'big'} rating={movie.tmdbRating} />
                    <div className={styles.year}>{movie.releaseYear}</div>
                    <div className={styles.genre}>{displayGenre}</div>
                    <div className={styles.runtime}>{formatRuntime(movie.runtime)}</div>
                </div>
                <div className={styles.title}>{movie.title}</div>
                <div className={styles.plotContainer}>
                    <div
                        ref={plotRef}
                        className={`${styles.plot} ${isPlotExpanded ? styles.plotExpanded : styles.plotCollapsed}`}
                    >
                        {movie.plot}
                    </div>
                    {shouldShowExpandButton && (
                        <button
                            className={styles.expandButton}
                            onClick={togglePlot}
                        >
                            Развернуть
                        </button>
                    )}
                    {isPlotExpanded && (
                        <button
                            className={styles.expandButton}
                            onClick={togglePlot}
                        >
                            Свернуть
                        </button>
                    )}
                </div>
                <div className={`${styles.buttons} ${fullButtons ? styles.fullButtons : ''}`}>
                    <div className={styles.trailerButton}>
                        <Button size={'large'} fill={'hovered'} onClick={handleTrailerClick}>Трейлер</Button>
                    </div>
                    <div className={styles.otherButtons}>
                        {fullButtons && <Button size={'large'} priority={'secondary'} onClick={handleAboutButtonClick}>О фильме</Button>}
                        <Button size={'small'} priority={'primary'} onClick={handleToggleFavorites} disabled={addingToFavorites || removingFromFavorites}>
                            {isInFavorites ? <img src="/like_fill.svg" alt="L"/> : <img src="/like.svg" alt="L"/>}
                        </Button>
                        {fullButtons && <Button size={'small'} priority={'primary'} onClick={handleReroll}>
                            <img
                                src="/reroll.svg"
                                alt="R"
                                className={loading ? styles.rotating : ''}
                            />
                        </Button>}
                    </div>
                </div>
            </div>
            <div className={styles.preview}>
                <img className={styles.poster} src={movie.backdropUrl} alt="Film Moment"/>
            </div>
            <TrailerModal
                isOpen={isTrailerModalOpen}
                onClose={() => setIsTrailerModalOpen(false)}
                trailerUrl={movie.trailerUrl}
                trailerYoutubeId={movie.trailerYoutubeId}
            />
            {isAuthModalOpen && (
                <AuthModal
                    onClose={() => setIsAuthModalOpen(false)}
                    onLoginSuccess={handleAuthSuccess}
                />
            )}
        </div>
    );
};

export default MovieDescription;