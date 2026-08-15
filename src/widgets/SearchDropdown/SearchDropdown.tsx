import { useNavigate } from 'react-router-dom';
import styles from './SearchDropdown.module.scss';
import type { Movie } from '../../shared/types/movie';
import Rating from "../../shared/ui/Rating/Rating.tsx";
import { getGenreNameRu } from '../../shared/utils/getGenreNameRu';

type SearchDropdownProps = {
    movies: Movie[];
    isLoading: boolean;
    onClose: () => void;
}

const SearchDropdown = ({ movies, isLoading, onClose }: SearchDropdownProps) => {
    const navigate = useNavigate();

    const handleMovieClick = (movieId: number) => {
        navigate(`/movie/${movieId}`);
        onClose();
    };

    const getRandomGenre = (genres: string[]): string => {
        if (genres.length === 0) return '';
        const randomIndex = Math.floor(Math.random() * genres.length);
        return getGenreNameRu(genres[randomIndex]);
    };

    if (isLoading) {
        return (
            <div className={styles.dropdown}>
                <div className={styles.loading}>Загрузка...</div>
            </div>
        );
    }

    return (
        <div className={styles.dropdown}>
            {movies.length === 0 ? (
                <div className={styles.noResults}>Таких фильмов у нас нет :(</div>
            ) : (
                movies.map((movie) => (
                <div
                    key={movie.id}
                    className={styles.item}
                    onClick={() => handleMovieClick(movie.id)}
                >
                    {movie.posterUrl ? <img src={movie.posterUrl} alt={movie.title} className={styles.poster} /> : <div className={styles.empty}>{movie.title[0]}</div>}
                    <div className={styles.info}>
                        <div className={styles.topInfo}>
                            <Rating type={'small'} rating={movie.tmdbRating} />
                            <div className={styles.year}>{movie.releaseYear}</div>
                            <div className={styles.genres}>
                                <span className={styles.genresDesktop}>
                                    {movie.genres.map(genre => getGenreNameRu(genre)).join(', ')}
                                </span>
                                <span className={styles.genresMobile}>
                                    {getRandomGenre(movie.genres)}
                                </span>
                            </div>
                            <div className={styles.year}>{movie.runtime} мин</div>
                        </div>
                        <div className={styles.title}>{movie.title}</div>

                    </div>
                </div>
                ))
            )}
        </div>
    );
};

export default SearchDropdown;

