import styles from './GenreCardSkeleton.module.scss';

const GenreCardSkeleton = () => {
    return (
        <div className={styles.card}>
            <div className={styles.posterContainer}>
                <div className={styles.skeleton} />
            </div>
            <div className={styles.name}>
                <div className={styles.skeletonText} />
            </div>
        </div>
    );
};

export default GenreCardSkeleton;

