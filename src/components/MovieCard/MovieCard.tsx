import { useNavigate } from 'react-router-dom';
import styles from './MovieCard.module.scss';
import type {Movie} from "../../shared/types/movie.ts";

type MovieCardProps = {
    index?: number;
    movie: Movie;
    type?: 'default' | 'favorites';
    onRemove?: (movieId: number) => void;
}

const MovieCard = ({ index, type = 'default', movie, onRemove}: MovieCardProps) => {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/movie/${movie.id}`);
    };

    const handleRemoveClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onRemove) {
            onRemove(movie.id);
        }
    };

    return (
        <div className={styles.card} onClick={handleCardClick}>
            {movie.posterUrl ? <img src={movie.posterUrl} alt="" className={styles.poster}/> : <div className={styles.emptyPoster}>{movie.title}</div>}
            {index && <div className={styles.index}>{index}</div>}
            {type === 'favorites' && onRemove && (
                <div className={styles.closeButton} onClick={handleRemoveClick}>
                    <img src="/cross_black.svg" alt="X"/>
                </div>
            )}
        </div>
    );
};

export default MovieCard;