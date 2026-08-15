import { useParams } from 'react-router-dom';
import { useGetMovieById } from '../../shared/api/hooks/useGetMovieById.ts';
import MovieDescription from "../../components/MovieDescription/MovieDescription.tsx";
import styles from './Movie.module.scss';
import languages from '@cospired/i18n-iso-languages'
import ru from '@cospired/i18n-iso-languages/langs/ru.json'
import { formatRevenue } from '../../shared/utils/formatRevenue';

const Movie = () => {
    const { id } = useParams<{ id: string }>();
    const { movie, loading, error } = useGetMovieById(id || '');

    languages.registerLocale(ru)

    if (error) {
        return <div>Ошибка загрузки фильма</div>;
    }

    if (loading || !movie) {
        return (
            <div className={styles.movie}>
                <MovieDescription movie={null} loading={loading}/>
            </div>
        );
    }

    return (
        <div className={styles.movie}>
            <MovieDescription movie={movie} loading={loading}/>
            <div className={styles.aboutMovie}>
                <div className={styles.aboutTitle}>О фильме</div>
                <ul className={styles.aboutContent}>
                    <li>
                        <span className={styles.label}>Язык оригинала</span>
                        <span className={styles.dots}></span>
                        <span className={styles.value}>{(() => {
                            const langName = languages.getName(movie.language, 'ru');
                            return langName ? langName.charAt(0).toUpperCase() + langName.slice(1).toLowerCase() : movie.language;
                        })()}</span>
                    </li>
                    <li>
                        <span className={styles.label}>Бюджет</span>
                        <span className={styles.dots}></span>
                        <span className={styles.value}>{formatRevenue(movie.budget)}</span>
                    </li>
                    <li>
                        <span className={styles.label}>Выручка</span>
                        <span className={styles.dots}></span>
                        <span className={styles.value}>{formatRevenue(movie.revenue)}</span>
                    </li>
                    <li>
                        <span className={styles.label}>Режиссёр</span>
                        <span className={styles.dots}></span>
                        <span className={styles.value}>{movie.director || 'Нет информации'}</span>
                    </li>
                    <li>
                        <span className={styles.label}>Продакшен</span>
                        <span className={styles.dots}></span>
                        <span className={styles.value}>{movie.production || 'Нет информации'}</span>
                    </li>
                    <li>
                        <span className={styles.label}>Награды</span>
                        <span className={styles.dots}></span>
                        <span className={styles.value}>{movie.awardsSummary || 'Нет информации'}</span>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Movie;

