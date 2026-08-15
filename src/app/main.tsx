import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "../pages/HomePage/Home.tsx";
import Genres from "../pages/GenresPage/Genres.tsx";
import Layout from "../pages/Layout/Layout.tsx";
import Movie from "../pages/MoviePage/Movie.tsx";
import Genre from "../pages/GenrePage/Genre.tsx";
import Profile from "../pages/ProfilePage/Profile.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Layout />}>
                <Route index element={<Home />} />
                <Route path='genres' element={<Genres />} />
                <Route path='genre/:genreName' element={<Genre />} />
                <Route path='movie/:id' element={<Movie />} />
                <Route path='profile' element={<Profile />} />
            </Route>
        </Routes>
    </BrowserRouter>
  </StrictMode>
)
