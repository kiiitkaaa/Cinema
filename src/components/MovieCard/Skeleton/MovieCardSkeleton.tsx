import styles from './MovieCardSkeleton.module.scss';

const MovieCardSkeleton = () => {
    return (
        <div className={styles.card}>
            <div className={styles.skeleton} />
        </div>
    );
};

export default MovieCardSkeleton;

