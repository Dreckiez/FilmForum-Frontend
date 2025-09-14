"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { movietemp } from "@/utils/temp";
import { notFound } from "next/navigation";
import Link from "next/link";

type Genre = {
    genre_id: number;
    name: string;
}

type Movie = {
    movie_id: number;
    title: string;
    overview: string;
    poster_path: string;
    release_date: string;
    average_rating: number;
    genres: Genre[];
};

export default function MovieTag(){
    const params = useParams();
    const genreName = params.tagName as string;

    const [movies, setMovies] = useState<Movie[]>([]);
    const [movies_error, setMoviesError] = useState(false);
    // const [movies, setMovies] = useState<Movie[]>(movietemp);

    const [genres, setGenres] = useState<Genre[]>([]);
    const [genres_error, setGenresError] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const fetchMovie = async () => {
        try {
            const movie_res = await fetch(`/api/movies/movie/search/?genreName=${genreName}&page=${currentPage}`, {cache: "no-store", method: "GET", credentials: "include"});

            if (movie_res.status === 404) notFound();

            if (!movie_res.ok)
                setMoviesError(true);
            else {
                const movie_data = await movie_res.json();
                setMovies(movie_data.message.results);
                setTotalPages(Math.ceil(movie_data.message.count / 10));
            }
        } catch (error) {
            setMoviesError(true);
        }
    }

    const fetchGenres = async () => {
        try {
            const movie_res = await fetch(`/api/movies/genre/get`, {cache: "no-store", method: "GET", credentials: "include"});

            if (movie_res.status === 404) notFound();

            if (!movie_res.ok)
                setGenresError(true);
            else {
                const movie_data = await movie_res.json();
                setGenres(movie_data.message.results);
            }
        } catch (error) {
            setGenresError(true);
        }
    }

    useEffect(() => {
        fetchMovie();
        fetchGenres();
    }, []);

    useEffect(() => {
        fetchMovie();
    }, [currentPage]);

    


    return (
        <>
            <div className="w-screen h-fit flex justify-center mt-[4.1rem]">
                <div className="w-[71rem] h-fit flex flex-col items-center gap-[1rem]]">
                    <div className="w-[100vw] flex justify-center items-center h-[8rem]">
                        <p className="font-hammer text-[45px] text-[#ffffff]">{decodeURIComponent(genreName)}</p>
                    </div>

                    <div className="flex justify-between w-full">
                        <div className="w-[51.125rem] h-fit p-[1rem_0] rounded-[.5rem] flex flex-col gap-[1rem] overflow-hidden" style={{border: `1px solid #4b4b4b`}}>
                            {movies.map((movie, index) => (
                                <div key={movie.movie_id} className={`w-full h-fit flex gap-[.75rem] p-[0_1rem] hover:scale-[1.01] hover:cursor-pointer ${index !== movies.length - 1 ? "border-b-[2px] border-[#4b4b4b] pb-[1rem]" : ""}`}>
                                    <Link href={`/movies/movie/${movie.movie_id}`}>
                                        <div className="w-[4rem] h-[6rem] overflow-hidden rounded-[.4rem]">
                                            <img src={movie.poster_path} />
                                        </div>
                                    </Link>
                                    <div className="flex flex-col">
                                        <Link href={`/movies/movie/${movie.movie_id}`}>
                                            <p className="font-inter_semi_bold">{movie.title} <span className="inter_light text-[#5b5b5b]">({movie.release_date.split("-")[0]})</span></p>
                                        </Link>
                                        <div className="flex items-center gap-[0.2rem]">
                                            <svg width="1.1rem" height="1.1rem" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7.75365 1.31415L6.04416 4.83285C5.86475 5.20213 5.50902 5.45405 5.10113 5.5007L1.51455 5.91083C0.481639 6.02894 0.0773979 7.3152 0.857043 8.00296L3.69 10.502C4.01581 10.7894 4.16082 11.2305 4.06913 11.6552L3.21513 15.6102C3.00121 16.601 4.03592 17.3943 4.93717 16.9305L8.28394 15.2083C8.62851 15.031 9.0375 15.031 9.38208 15.2083L12.7288 16.9305C13.6301 17.3943 14.6648 16.601 14.4509 15.6102L13.5969 11.6552C13.5052 11.2305 13.6502 10.7894 13.976 10.502L16.809 8.00296C17.5886 7.3152 17.1844 6.02894 16.1515 5.91083L12.5649 5.5007C12.157 5.45405 11.8013 5.20213 11.6219 4.83285L9.91237 1.31415C9.47472 0.413333 8.19129 0.413336 7.75365 1.31415Z" fill="#FEEC30"/>
                                            </svg>
                                            <p>{movie.average_rating}</p>
                                        </div>
                                        <p className="w-[44rem] h-[1.6rem] overflow-auto font-inter_light text-[#a2a2a2]">{movie.overview}</p>
                                        <div className="flex gap-[0.3rem]">
                                            {movie.genres.map((genre) => (
                                                <Link key={genre.genre_id} href={`/movies/tag/${genre.name}`}>
                                                    <div  className="w-fit p-[0_1rem_0.1rem_1rem] h-[1.3rem] rounded-[1rem] bg-[#5b5b5b] text-white flex justify-center items-center text-[14px] font-inter" style={{border: `1px solid #5b5b5b`}}>
                                                        {genre.name}
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-[0.5rem]">
                            <p className="font-inter_medium sticky top-[8rem]">Other tags you might enjoy</p>
                            <div className="w-[17rem] h-fit flex flex-wrap gap-[.5rem] sticky top-[10rem]">
                                {genres?.map((genre) => (
                                    <Link key={genre.genre_id} href={`/movies/tag/${genre.name}`}>
                                        <div className="w-fit h-[1.65rem] p-[0_1.25rem_0.1rem_1.25rem] mb-[.2rem] rounded-[20rem] flex items-center font-inter_light text-[14px] text-[#ddd]" style={{border: `1px solid #fff`}}>
                                            {genre.name}
                                        </div>
                                    </Link>
                                ))}

                            </div>

                        </div>
                    </div>
                    
                    {totalPages > 1 && (
                        <div className="flex justify-center gap-2 mt-4 mr-[19rem]">
                            {(() => {
                            const pages: (number | string)[] = [];
                            const delta = 1; // how many neighbors to show

                            for (let i = 1; i <= totalPages; i++) {
                                if (
                                i === 1 || // first page
                                i === totalPages || // last page
                                (i >= currentPage - delta && i <= currentPage + delta) // neighbors
                                ) {
                                pages.push(i);
                                } else if (
                                pages[pages.length - 1] !== "..." // prevent duplicate "..."
                                ) {
                                pages.push("...");
                                }
                            }

                            return pages.map((page, idx) =>
                                page === "..." ? (
                                <span key={idx} className="px-3 py-1">
                                    ...
                                </span>
                                ) : (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentPage(page as number)}
                                    className={`px-3 py-1 rounded ${
                                    page === currentPage
                                        ? "bg-[#4d4d4d] brightness-80 hover:cursor-pointer text-white"
                                        : "bg-[#4d4d4d] hover:brightness-80 hover:cursor-pointer"
                                    }`}
                                >
                                    {page}
                                </button>
                                )
                            );
                            })()}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}