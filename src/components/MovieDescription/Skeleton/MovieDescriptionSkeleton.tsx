import styles from './MovieDescriptionSkeleton.module.scss';

type MovieDescriptionSkeletonProps = {
    fullButtons?: boolean;
}

const MovieDescriptionSkeleton = ({ fullButtons }: MovieDescriptionSkeletonProps) => {
    return (
        <div className={styles.random}>
            <div className={styles.info}>
                <div className={styles.infoHeader}>
                    <div className={`${styles.skeleton} ${styles.skeletonRating}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonYear}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonGenre}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonRuntime}`} />
                </div>
                <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
                <div className={styles.plotContainer}>
                    <div className={`${styles.skeleton} ${styles.skeletonPlotLine}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonPlotLine}`} />
                    <div className={`${styles.skeleton} ${styles.skeletonPlotLineShort}`} />
                </div>
                <div className={`${styles.buttons} ${fullButtons ? styles.fullButtons : ''}`}>
                    <div className={styles.trailerButton}>
                        <div className={`${styles.skeleton} ${styles.skeletonButtonLarge}`} />
                    </div>
                    <div className={styles.otherButtons}>
                        {fullButtons && <div className={`${styles.skeleton} ${styles.skeletonButtonLarge}`} />}
                        <div className={`${styles.skeleton} ${styles.skeletonButtonSmall}`} />
                        {fullButtons && <div className={`${styles.skeleton} ${styles.skeletonButtonSmall}`} />}
                    </div>
                </div>
            </div>
            <div className={styles.preview}>
                <div className={`${styles.skeleton} ${styles.skeletonPoster}`} />
            </div>
        </div>
    );
};

export default MovieDescriptionSkeleton;

