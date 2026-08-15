import styles from './Genres.module.scss';
import { useGetGenres } from '../../shared/api/hooks/useGetGenres.ts';
import GenreCard from '../../shared/ui/GenreCard/GenreCard';
import GenresSkeleton from './Skeleton/GenresSkeleton.tsx';

const Genres = () => {
    const { genres, loading } = useGetGenres();

    if (loading) {
        return <GenresSkeleton />;
    }

    return (
        <div className={styles.genres}>
            <div className={styles.title}>Жанры фильмов</div>
            <div className={styles.cards}>
                {genres.map((genre, index) => (
                    <GenreCard key={index} genre={genre} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Genres;
