"use client";

import { useParams, notFound, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

type Genre = {
    genre_id: number;
    name: string;
}

type Director = {
    director_id: number;
    name: string;
    img_path: string;
}

type Actor = {
    actor_id: number;
    actor_name: string;
    actor_img: string;
    role_name: string;
}

type Movie = {
    movie_id: number;
    title: string;
    overview: string;
    poster_path: string;
    trailer_path: string;
    release_date: string;
    runtime: number;
    average_rating: number;
    rating_count: number;
    genres: Genre[];
    cast: Actor[];
    directors: Director[];
    in_watchlist: boolean;
    user_rating: number | null;
    related_movies: Movie[];
};

export default function MovieCastList(){
    const params = useParams();
    const movieID = params.movieID as string;

    const router = useRouter();

    const [movie_error, setMovieError] = useState(false);
    const [movie, setMovie] = useState<Movie | null>(null);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const movie_res = await fetch(`/api/movies/movie/get?movieID=${encodeURIComponent(movieID)}`, {cache: "no-store", method: "GET"});

                if (movie_res.status === 404) notFound();

                if (!movie_res.ok)
                    setMovieError(true);
                else {
                    const movie_data = await movie_res.json();
                    movie_data.message.trailer_path = movie_data.message.trailer_path.replace(/(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([^&\s]+)/,
                    "https://www.youtube.com/embed/$1?autoplay=1&mute=1");
                    setMovie(movie_data.message);
                }
            } catch (error) {
                setMovieError(true);
            }
        }

        fetchMovie();
    }, [movieID]);

    return (
        <>
            {movie_error ? (
                <div>

                </div>
            ) : (
                movie && (
                    <div className="flex flex-col items-center gap-[1.5rem]">
                        <div className={`relative w-screen h-[20rem] flex flex-col justify-center items-center pt-[5rem] mb-[1rem] overflow-hidden before:content-[''] before:absolute before:inset-0 before:bg-[image:var(--backdrop-custom)] before:bg-center before:bg-no-repeat before:bg-[length:40%] before:bg-cover before:blur-[1.25rem] before:brightness-[.25] before:z-0`} style={{'--backdrop-custom': `url(${movie.poster_path})`} as React.CSSProperties}>
                            <div className="absolute flex items-center justify-center top-[5rem]">
                                <svg width="1rem" height="1rem" viewBox="0 0 20 25" className="mt-[0.2rem]" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18.25 23.5L2.25 12.5L18.25 1.5"
                                    stroke="#FF7104" strokeWidth="7" strokeLinecap="round" transform="scale(0.6, 0.8)" strokeLinejoin="round"/>
                                </svg>

                                <button onClick={() => router.push(`/movies/movie/${movie.movie_id}`)} className="cursor-pointer z-1 mr-[70rem] font-inter_bold">Back</button>
                            </div>
                            <p className="font-inter_bold text-[30px] z-1">Related Movies for: {movie.title}</p>
                            <img className="z-1 w-[8rem] h-[12rem] rounded-[.75rem] filter-none" style={{border: `2px solid #fff`}} src={movie.poster_path} />
                        </div>

                        <div className="grid gap-[3rem]" style={{gridTemplateColumns: `repeat(5, 1fr)`}}>
                            {movie.related_movies.map((movie) => (
                                <div onClick={() => router.push(`/movies/movie/${movie.movie_id}`)} key={movie.movie_id} className="cursor-pointer w-[10rem] h-[16rem] flex flex-col items-center cursor-pointer hover:brightness-[80%]">
                                    <img className="w-full h-[90%] object-cover object-center rounded-[.75rem] shadow-[0_1px_1.25rem_rgba(0,0,0,0.75)]"  src={movie.poster_path}/>
                                    <p className="text-[#a2a2a2] text-[14px] mt-[.2rem] text-center">{movie.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            )}
        </>
    )
}