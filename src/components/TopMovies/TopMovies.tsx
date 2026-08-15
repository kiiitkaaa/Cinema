import styles from './TopMovies.module.scss';
import {useGetTop10Movies} from "../../shared/api/hooks/useGetTop10Movies.ts";
import MovieCard from "../MovieCard/MovieCard.tsx";

const TopMovies = () => {
    const { movies } = useGetTop10Movies()
    if (!movies) return;

    return (
        <div className={styles.top}>
            <div className={styles.title}>Топ 10 фильмов</div>
            <div className={styles.cards}>
                {movies.map((movie, index) => (
                    <MovieCard key={movie.id} index={index + 1} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default TopMovies;