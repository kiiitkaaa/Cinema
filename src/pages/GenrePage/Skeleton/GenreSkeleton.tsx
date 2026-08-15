import styles from './GenreSkeleton.module.scss';
import MovieCardSkeleton from '../../../components/MovieCard/Skeleton/MovieCardSkeleton';

const GenreSkeleton = () => {
    const skeletonCards = Array.from({ length: 20 }, (_, i) => i);

    return (
        <div className={styles.genre}>
            <div className={styles.title}>
                <div className={styles.skeletonBack} />
                <div className={styles.skeletonTitle} />
            </div>
            <div className={styles.cards}>
                {skeletonCards.map((index) => (
                    <MovieCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default GenreSkeleton;

