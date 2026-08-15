import styles from './Home.module.scss';
import RandomMovie from "../../components/RandomMovie/RandomMovie.tsx";
import TopMovies from "../../components/TopMovies/TopMovies.tsx";

const Home = () => {
    return (
        <div className={styles.home}>
            <RandomMovie />
            <TopMovies />
        </div>
    );
};

export default Home;