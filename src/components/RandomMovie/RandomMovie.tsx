import {useGetRandomMovie} from "../../shared/api/hooks/useGetRandomMovie.ts";
import MovieDescription from "../MovieDescription/MovieDescription.tsx";

const RandomMovie = () => {
    const {movie, loading, refetch} = useGetRandomMovie()

    return (
        <MovieDescription movie={movie} fullButtons loading={loading} refetch={refetch} />
    );
};

export default RandomMovie;