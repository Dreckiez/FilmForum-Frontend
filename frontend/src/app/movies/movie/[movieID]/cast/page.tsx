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
                <div className="flex gap-[.4rem] justify-center mt-[20rem]">
                    <div className="pt-[1.15rem]">
                        <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                        </svg>
                    </div>
                    <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Cast</p>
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
                            <p className="font-inter_bold text-[30px] z-1">Cast for: {movie.title}</p>
                            <img className="z-1 w-[8rem] h-[12rem] rounded-[.75rem] filter-none" style={{border: `2px solid #fff`}} src={movie.poster_path} />
                        </div>

                        <div className="grid gap-[3rem]" style={{gridTemplateColumns: `repeat(5, 1fr)`}}>
                            {movie.cast.map((actor) => (
                                <div key={actor.actor_id} onClick={() => router.push(`/movies/actor/${actor.actor_id}`)} className="w-[10rem] h-[16rem] bg-white rounded-[1rem] overflow-hidden shadow-[0_1px_1.25rem_rgba(0,0,0,0.75)] z-1 cursor-pointer hover:brightness-[80%]" style={{border: `3px solid #a2a2a2`}}>
                                    <div className="w-full h-[74%] overflow-hidden">
                                        {actor.actor_img ? (
                                            <img className="w-full h-full object-cover object-[center_20%]" src={actor.actor_img}/>
                                        ) : (
                                            <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                            </svg>
                                        )}
                                    </div>

                                    <div className="p-[0_0.75rem] h-[10rem] flex flex-col mt-[.2rem] items-center">
                                        <p className="font-inter_semi_bold text-[#000000] text-[1rem] leading-none text-center">{actor.actor_name}</p>

                                        <p className="font-inter pt-[.15rem] text-[#000000] mt-[.2rem] text-[1rem] leading-none text-center">
                                            {actor.actor_name.length > 15 ?
                                                actor.role_name.length > 15 ?
                                                    actor.role_name.slice(0, 15) + '...' :
                                                    actor.role_name
                                                :
                                                actor.role_name.length > 20 ?
                                                    actor.role_name.slice(0, 20) + '...' :
                                                    actor.role_name
                                            }
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            )}
        </>
    )
}