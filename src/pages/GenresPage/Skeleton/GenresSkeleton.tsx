import styles from './GenresSkeleton.module.scss';
import GenreCardSkeleton from '../../../shared/ui/GenreCard/Skeleton/GenreCardSkeleton';

const GenresSkeleton = () => {
    const skeletonCards = Array.from({ length: 10 }, (_, i) => i);

    return (
        <div className={styles.genres}>
            <div className={styles.title}>
                <div className={styles.skeletonTitle} />
            </div>
            <div className={styles.cards}>
                {skeletonCards.map((index) => (
                    <GenreCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default GenresSkeleton;

