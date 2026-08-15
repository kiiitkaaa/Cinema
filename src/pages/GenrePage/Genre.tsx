import { useParams, useNavigate } from 'react-router-dom';
import { useGetMoviesByGenre } from '../../shared/api/hooks/useGetMoviesByGenre.ts';
import { getGenreNameRu } from '../../shared/utils/getGenreNameRu';
import MovieCard from '../../components/MovieCard/MovieCard';
import GenreSkeleton from './Skeleton/GenreSkeleton.tsx';
import styles from './Genre.module.scss';

const Genre = () => {
    const { genreName } = useParams<{ genreName: string }>();
    const { movies, loading } = useGetMoviesByGenre(genreName || '', 50);
    const navigate = useNavigate();

    if (!genreName) return;

    if (loading) {
        return <GenreSkeleton />;
    }

    const handleTitleClick = () => {
        navigate(-1);
    };

    return (
        <div className={styles.genre}>
            <div className={styles.title} onClick={handleTitleClick}>
                <img src="/back.svg" alt=""/>
                {getGenreNameRu(genreName)}</div>
            <div className={styles.cards}>
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default Genre;

