import styles from './GenreCard.module.scss';
import { getGenreNameRu } from '../../utils/getGenreNameRu.ts';
import { useGetMoviesByGenre } from '../../api/hooks/useGetMoviesByGenre.ts';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

type GenreCardProps = {
    genre: string;
    index: number;
}

const GenreCard = ({ genre, index }: GenreCardProps) => {
    const { movies } = useGetMoviesByGenre(genre, 10);
    const navigate = useNavigate();
    
    const movie = useMemo(() => {
        if (!movies || movies.length === 0) return null;
        const movieIndex = index % movies.length;
        return movies[movieIndex];
    }, [movies, index]);

    const handleClick = () => {
        navigate(`/genre/${genre}`);
    };

    return (
        <div className={styles.card} onClick={handleClick}>
            <div className={styles.posterContainer}>
                {movie?.backdropUrl ? (
                    <img src={movie.backdropUrl} alt="" className={styles.poster} />
                ) : (
                    <div className={styles.emptyPoster}></div>
                )}
            </div>
            <div className={styles.name}>{getGenreNameRu(genre)}</div>
        </div>
    );
};

export default GenreCard;

