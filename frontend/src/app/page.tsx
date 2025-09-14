"use client";

import Link from "next/link"
import { useState, useEffect } from "react";
import { useUser } from "@/context/UserContext"

type Genre = {
    genre_id: number;
    name: string;
}

type Movie = {
    movie_id: number;
    title: string;
    overview: string;
    poster_path: string;
    backdrop_path:string;
    trailer_path: string;
    release_date: string;
    runtime: number;
    average_rating: number;
    rating_count: number;
    genres: Genre[];
    in_watchlist: number[];
    user_rating: number | null;
};

type Tag = {
    tag_id: number;
    tag_name: string;
}

type Blog = {
    blog_id: number;
    title: string;
    user: string;
    user_id: number | string;
    user_avt: string;
    brief_desc: string;
    created_at: string;
    upvote_count: number;
    upvote_status: boolean;
    saved_status: boolean;
    comment_count: number;
    thumbnail: string;
};

function chunkArray<T>(arr: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
}

export default function Home() {
    
    const { isLoggedIn } = useUser();

    const [movierec, setMovieRec] = useState<Movie[]>([]);
    const [movierec_error, setMovieRecError] = useState(false);
    const [movierec_loading, setMovieRecLoading] = useState(true);

    const [movietrending, setMovieTrending] = useState<Movie[]>([]);
    const [movietrending_error, setMovieTrendingError] = useState(false);
    const [movietrending_loading, setMovieTrendingLoading] = useState(true);
    
    const [inTheater, setInTheater] = useState<Movie[]>([]);
    const [inTheater_error, setInTheaterError] = useState(false);
    const [inTheater_loading, setInTheaterLoading] = useState(true);
    const [inTheaterIndex, setInTheaterIndex] = useState(0);

    const [topblog, setTopBlog] = useState<Blog[]>([]);
    const [topblog_error, setTopBlogError] = useState(false);
    const [topblog_loading, setTopBlogLoading] = useState(true);

    useEffect(() => {
        const fetchMovieRec = async () => {
            try {
                const movie_res = await fetch(`/api/movies/recommend`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (!movie_res.ok) {
                    setMovieRecError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setMovieRec(movie_data.message);
                }
                setMovieRecLoading(false);
            } catch (error) {
                setMovieRecError(true);
                setMovieRecLoading(false);
            }
        }

        const fetchMovieTrending = async () => {
            try {
                const movie_res = await fetch(`/api/movies/trending`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (!movie_res.ok) {
                    setMovieTrendingError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setMovieTrending(movie_data.message);
                }
                setMovieTrendingLoading(false);
            } catch (error) {
                setMovieTrendingError(true);
                setMovieTrendingLoading(false);
            }
        }
        
        const fetchMovieInTheater = async () => {
            try {
                const movie_res = await fetch(`/api/movies/intheatre`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (!movie_res.ok) {
                    setInTheaterError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setInTheater(movie_data.message);
                }
                setInTheaterLoading(false);
            } catch (error) {
                setInTheaterError(true);
                setInTheaterLoading(false);
            }
        }

        const fetchTopBlog = async () => {
            try {
                const blog_res = await fetch(`/api/blog/trending`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (!blog_res.ok) {
                    setTopBlogError(true);
                }
                else {
                    const blog_data = await blog_res.json();
                    setTopBlog(blog_data.message);
                }
                setTopBlogLoading(false);
            } catch (error) {
                setTopBlogError(true);
                setTopBlogLoading(false);
            }
        }

        fetchMovieRec();
        fetchMovieInTheater();
        fetchMovieTrending();
        fetchTopBlog();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setInTheaterIndex((prevIndex) => (prevIndex + 1) % inTheater.length);
        }, 3000); // change every 3s

        return () => clearInterval(interval); // cleanup on unmount
    }, [inTheater.length]);


    const MovieRecChunk = chunkArray(movierec, 5);
    const [currentRecMovieChunk, setCurrentRecMovieChunk] = useState(0);
    const nextRecMovieSlide = () => setCurrentRecMovieChunk((prev) => (prev + 1) % MovieRecChunk.length);
    const prevRecMovieSlide = () => setCurrentRecMovieChunk((prev) => (prev - 1 + MovieRecChunk.length) % MovieRecChunk.length);

    const MovieTrendingChunk = chunkArray(movietrending, 5);
    const [currentMovieTrendingChunk, setCurrentMovieTrendingChunk] = useState(0);
    const nextMovieTrendingSlide = () => setCurrentMovieTrendingChunk((prev) => (prev + 1) % MovieTrendingChunk.length);
    const prevMovieTrendingSlide = () => setCurrentMovieTrendingChunk((prev) => (prev - 1 + MovieTrendingChunk.length) % MovieTrendingChunk.length);

    return (
        <>
            <div className="w-screen h-fit flex justify-center mt-[5rem]">
                <div className="w-[83rem] h-fit flex flex-col items-center gap-[4rem] p-[0_2rem] overflow-hidden">
                    <div className="flex flex-col items-start max-sm:h-[16.5rem] w-full">
                        <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                            <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                            <h5 className="font-inter font-semibold text-[1.25rem]/[1.25rem] whitespace-nowrap float-left">Currently in theatre</h5>
                            <img src="/svg/Down_arrow.svg" className="w-[1rem] h-[1rem] float-right m-[0.22rem_0_0_0.3rem]"/>
                        </div>
                        <div className="flex gap-[1.5rem] w-full">
                            <div className="w-full h-[35rem] relative">
                            {/* <div className="w-[60%] relative"> */}
                                {inTheater_error ? (
                                    <div className="w-full shadow-[0_0_1.5rem_rgba(0,0,0,0.6)] rounded-[.75rem] overflow-hidden">
                                        <div className="w-full h-[35rem] flex gap-[.2rem] items-center justify-center">
                                            <div className="mt-[.3rem]">
                                                <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                                </svg>
                                            </div>
                                            <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Movies</p>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className={`${inTheater_loading && "animate-pulse "} w-full h-full shadow-[0_0_1.5rem_rgba(0,0,0,0.6)] rounded-[.75rem] overflow-hidden`}>
                                            <div className={`w-[2000%] h-full leading-0 flex`} style={{transition: `margin-left 400ms cubic-bezier(0.770, 0.000, 0.175, 1.00)`, marginLeft: `-${inTheaterIndex * 100}%`}}>
                                                {inTheater.map((movie) => (
                                                    <div key={movie.movie_id} className="w-[5%] rounded-[.5rem] block float-left bg-contain aspect-[35/22]">
                                                        <Link href={`/movies/movie/${movie.movie_id}`} className="relative">
                                                            <img className="w-full h-full object-cover object-center block" src={movie.backdrop_path} />
                                                            <p className="absolute top-[28rem] max-w-[70rem] left-0 w-fit px-[2rem] py-[2rem] h-fit bg-[#3b3b3b] text-[#ffa51f]  font-inter_bold text-[30px] whitespace-nowrap rounded-tr-[1rem]  rounded-br-[1rem]">
                                                                {movie.title}
                                                            </p>
                                                        </Link>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        {!inTheater_loading && (
                                            <div className="w-full h-full absolute flex items-center justify-between inset-0 pointer-events-none">
                                                <button onClick={() => setInTheaterIndex((inTheaterIndex - 1 + inTheater.length) % inTheater.length)} className="pointer-events-auto cursor-pointer w-[2.3rem] h-[4rem] hover:opacity-100 opacity-[0.4] absolute bg-contain left-0 m-[0_0_0_0.2rem] block" style={{background: `url(/svg/Left.svg) no-repeat`, transition: `opacity 200ms ease-out`}}></button>
                                                <button onClick={() => setInTheaterIndex((inTheaterIndex + 1) % inTheater.length)} className="pointer-events-auto cursor-pointer w-[2.3rem] h-[4rem] hover:opacity-100 opacity-[0.4] absolute bg-contain right-0 m-[0_0.2rem_0_0] block" style={{background: `url(/svg/Right.svg) no-repeat`, transition: `opacity 200ms ease-out`}}></button>
                                            </div>
                                        )}
                                        <div className="w-full absolute bottom-[1rem] flex justify-center pointer-events-none">
                                            {inTheater.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setInTheaterIndex(idx)}
                                                    className={`pointer-events-auto w-[.8rem] aspect-square rounded-full m-[0_1rem] cursor-pointer border-[0.1rem] border-[#ff7104] transition-colors
                                                    ${inTheaterIndex === idx ? "bg-[#ff7104]" : "bg-[#2b2b2b80] opacity-65"}`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                    
                        </div>
                    </div>

                    <div className="flex flex-col items-start w-full ">
                        <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                            <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                            <h5 className="font-inter font-semibold text-[1.25rem]/[1.25rem] whitespace-nowrap float-left">Movies you might like</h5>
                        </div>
            
                        <div className="w-full relative">
                            {movierec_error ? (
                                <div className="w-full rounded-[1.55rem]">
                                    <div className="w-full h-[17rem] flex gap-[.2rem] items-center justify-center">
                                        <div className="mt-[.3rem]">
                                            <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                            </svg>
                                        </div>
                                        <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Movies</p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="w-full rounded-[1.55rem]">
                                        <div className="w-[500%] flex gap-[4.58rem]" style={{transition: `margin-left 500ms cubic-bezier(0.770, 0.000, 0.175, 1.00)`, marginLeft: `-${currentRecMovieChunk === 0 ? currentRecMovieChunk * 100 : currentRecMovieChunk * (100 + 5.8)}%`}}>
                                            {movierec_loading && (
                                                <div className="w-[20%] flex flex-row gap-[2rem] float-left">
                                                    {Array.from({ length: 5 }, (_, index) => (
                                                        <div key={index} className="animate-pulse w-[15rem] h-[26rem] aspect-[12.35/26] bg-[#3b3b3b] rounded-[1rem] overflow-hidden flex flex-col gap-[.3rem] items-center shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            {MovieRecChunk.map((group, groupIndex) => (
                                                <div key={groupIndex} className="w-[20%] flex flex-row gap-[2rem] float-left">
                                                    {group.map((recmovie) => (
                                                        <div key={recmovie.movie_id} className="w-[15rem] h-[26rem] aspect-[12.35/26] bg-[#e5e5e5] rounded-[1rem] overflow-hidden flex flex-col gap-[.3rem] items-center shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `solid 0.1rem #9c8166`}}>
                                                            <div className="w-full h-[66%] rounded-[1.55rem]">
                                                                <Link href={`/movies/movie/${recmovie.movie_id}`}>
                                                                    <img className="w-full h-full object-center object-cover block" src={recmovie.poster_path} />
                                                                </Link>
                                                            </div>
                                                            <div className="w-full p-[0_1rem] flex flex-row justify-between float-left">
                                                                <div className="flex gap-[0.2rem]">
                                                                    <img src="/svg/Rating.svg" className="w-[1.3rem] aspect-square float-left"/>
                                                                    <div className="text-[1.1rem] text-[#4d4d4d] font-inter_medium">{recmovie.average_rating}</div> 
                                                                </div>
                                                                {recmovie.user_rating ? (
                                                                    <img src="/svg/Rating.svg"/>
                                                                ) : (
                                                                    <img src="/svg/Rating_empty.svg"/>
                                                                )}
                                                            </div>
                                                            <div className="text-start text-[1rem] text-[#4d4d4d] p-[0_1rem] w-full h-[3.2rem] overflow-hidden">
                                                                <Link href={`/movies/movie/${recmovie.movie_id}`}>
                                                                    {recmovie.title}
                                                                </Link>
                                                            </div>
                                                            <div className="cursor-pointer hover:brightness-[80%] scale-[0.8]">
                                                                <Link href={isLoggedIn ? `/movies/movie/${recmovie.movie_id}` : `/login`}>
                                                                    {recmovie.in_watchlist.length > 0 ? (
                                                                        <img src="/svg/Watchlist_button_clicked.svg" alt="Watchlist" />
                                                                    ) : (
                                                                        <img src="/svg/Watchlist_button.svg" alt="Watchlist" />
                                                                    )}
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="absolute top-0 w-full h-full flex items-center pointer-events-none">
                                        { currentRecMovieChunk > 0 && (
                                            <button onClick={prevRecMovieSlide} className="pointer-events-auto w-[36.8px] h-[64px] cursor-pointer opacity-75 hover:opacity-100 absolute left-0 float-left bg-contain block" style={{background: `url(/svg/Left.svg) no-repeat`}}>
                                            </button>
                                        )}

                                        { currentRecMovieChunk < MovieRecChunk.length - 1 && (
                                            <button onClick={nextRecMovieSlide} className="pointer-events-auto w-[36.8px] h-[64px] cursor-pointer opacity-75 hover:opacity-100 absolute right-0 float-right bg-contain block" style={{background: `url(/svg/Right.svg) no-repeat`}}>
                                            </button>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col items-start w-full ">
                        <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                            <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                            <h5 className="font-inter font-semibold text-[1.25rem]/[1.25rem] whitespace-nowrap float-left">Trending Movies</h5>
                        </div>
                        <div className="w-full relative">
                            {movietrending_error ? (
                                    <div className="w-full rounded-[1.55rem]">
                                        <div className="w-full h-[17rem] flex gap-[.2rem] items-center justify-center">
                                            <div className="mt-[.3rem]">
                                                <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                                </svg>
                                            </div>
                                            <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Movies</p>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-full rounded-[1.55rem]">
                                            <div className="w-[500%] flex gap-[4.58rem]" style={{transition: `margin-left 500ms cubic-bezier(0.770, 0.000, 0.175, 1.00)`, marginLeft: `-${currentMovieTrendingChunk === 0 ? currentMovieTrendingChunk * 100 : currentMovieTrendingChunk * (100 + 5.8)}%`}}>
                                                {movietrending_loading && (
                                                    <div className="w-[20%] flex flex-row gap-[2rem] float-left">
                                                        {Array.from({ length: 5 }, (_, index) => (
                                                            <div key={index} className="animate-pulse w-[15rem] h-[26rem] aspect-[12.35/26] bg-[#3b3b3b] rounded-[1rem] overflow-hidden flex flex-col gap-[.3rem] items-center shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                                {MovieTrendingChunk.map((group, groupIndex) => (
                                                    <div key={groupIndex} className="w-[20%] flex flex-row gap-[2rem] float-left">
                                                        {group.map((trendmovie) => (
                                                            <div key={trendmovie.movie_id} className="w-[15rem] h-[26rem] aspect-[12.35/26] bg-[#e5e5e5] rounded-[1rem] overflow-hidden flex flex-col gap-[.3rem] items-center shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `solid 0.1rem #9c8166`}}>
                                                                <div className="w-full h-[66%] rounded-[1.55rem]">
                                                                    <Link href={`/movies/movie/${trendmovie.movie_id}`}>
                                                                        <img className="w-full h-full object-center object-cover block" src={trendmovie.poster_path} />
                                                                    </Link>
                                                                </div>
                                                                <div className="w-full p-[0_1rem] flex flex-row justify-between float-left">
                                                                    <div className="flex gap-[0.2rem]">
                                                                        <img src="/svg/Rating.svg" className="w-[1.3rem] aspect-square float-left"/>
                                                                        <div className="text-[1.1rem] text-[#4d4d4d] font-inter_medium">{trendmovie.average_rating}</div> 
                                                                    </div>
                                                                    {trendmovie.user_rating ? (
                                                                        <img src="/svg/Rating.svg"/>
                                                                    ) : (
                                                                        <img src="/svg/Rating_empty.svg"/>
                                                                    )}
                                                                </div>
                                                                <div className="text-start text-[1rem] text-[#4d4d4d] p-[0_1rem] w-full h-[3.2rem] overflow-hidden">
                                                                    <Link href={`/movies/movie/${trendmovie.movie_id}`}>
                                                                        {trendmovie.title}
                                                                    </Link>
                                                                </div>
                                                                <div className="cursor-pointer hover:brightness-[80%] scale-[0.8]">
                                                                    <Link href={isLoggedIn ? `/movies/movie/${trendmovie.movie_id}` : `/login`}>
                                                                        {trendmovie.in_watchlist.length > 0 ? (
                                                                            <img src="/svg/Watchlist_button_clicked.svg" alt="Watchlist" />
                                                                        ) : (
                                                                            <img src="/svg/Watchlist_button.svg" alt="Watchlist" />
                                                                        )}
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="absolute top-0 w-full h-full flex items-center pointer-events-none">
                                            { currentMovieTrendingChunk > 0 && (
                                                <button onClick={prevMovieTrendingSlide} className="pointer-events-auto w-[36.8px] h-[64px] cursor-pointer opacity-75 hover:opacity-100 absolute left-0 float-left bg-contain block" style={{background: `url(/svg/Left.svg) no-repeat`}}>
                                                </button>
                                            )}

                                            { currentMovieTrendingChunk < MovieTrendingChunk.length - 1 && (
                                                <button onClick={nextMovieTrendingSlide} className="pointer-events-auto w-[36.8px] h-[64px] cursor-pointer opacity-75 hover:opacity-100 absolute right-0 float-right bg-contain block" style={{background: `url(/svg/Right.svg) no-repeat`}}>
                                                </button>
                                            )}
                                        </div>
                                    </>
                                )}
                        </div>

                    </div>
                    
                    <div className="flex flex-col items-start w-full">
                        <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                            <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                            <h5 className="font-inter font-semibold text-[1.25rem]/[1.25rem] whitespace-nowrap float-left">Top blogs</h5>
                        </div>

                        <div className="w-full">
                            {topblog_error ? (
                               <div className="w-full h-[17rem] flex gap-[.2rem] items-center justify-center">
                                    <div className="mt-[.3rem]">
                                        <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                        </svg>
                                    </div>
                                    <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Blogs</p>
                                </div>
                            ) : (
                                <div className="w-full h-full grid gap-[1rem]" style={{gridTemplateColumns: `0.5fr 0.5fr`, gridTemplateRows: `auto auto`}}>
                                    {topblog_loading && (
                                        Array.from({ length: 4 }, (_, index) => (
                                            <div key={index} className="animate-pulse h-[10rem] bg-[#3b3b3b] rounded-[.65rem] relative flex w-[39rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                            </div>
                                        ))
                                    )}
                                    {topblog.map((blog) => (
                                        <div key={blog.blog_id} className="w-full h-[10rem] bg-white rounded-[.65rem] relative flex max-w-[39rem]">
                                            <Link href={`/blogs/blog/${blog.blog_id}`}>
                                                <div className="h-full aspect-[4/3] overflow-hidden" style={{borderRadius: `0.65rem 0 0 0.65rem`}}>
                                                    {blog.thumbnail ? (
                                                        <img className="w-full h-full object-cover object-center block" src={blog.thumbnail} />
                                                    ) : (
                                                        <div className="w-full h-full object-cover object-center block">
                                                            <svg width="318" height="384" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                                <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                            </svg>
                                                        </div>
                                                    )}
                                                </div>
                                            </Link>
                                            <div className="w-[23.5rem] m-[1.2rem_0_1.2rem_1rem] inset-0">
                                                <Link href={`/blogs/blog/${blog.blog_id}`}>
                                                    <div className="w-full h-[5rem] flex flex-col gap-[0.2rem]">
                                                        <p className="font-inter_medium text-black text-[1.2rem]">{blog.title}</p>
                                                        <span className="font-inter_light text-[1rem] text-black overflow-hidden">{blog.brief_desc ? blog.brief_desc : ""}</span>
                                                    </div>
                                                </Link>
                                                <div className="w-full flex flex-row items-center justify-between m-[0.6rem_0]">
                                                    <Link href={`/profile/${blog.user_id}`}>
                                                        <div className="flex flex-row items-center gap-[.5rem]">
                                                            <img src={blog.user_avt ? blog.user_avt : "/images/default_person.webp"} className="w-[1.6rem] aspect-square float-left m-[0.2rem_0.2rem_0.2rem_0.5rem] rounded-[100%]"/>
                                                            <p className="font-inter text-[1rem] text-black">{blog.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                        </div>
                                                    </Link>

                                                    <div className="flex items-center gap-[0.7rem]">
                                                        <div className="w-[.6rem] h-[1rem]">
                                                            <svg width="11" height="18" viewBox="0 0 11 18" fill={blog.saved_status ? "#4D4D4D" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M7.5 1.5H3.5C2.5 1.5 1.98663 2.03442 1.49331 2.52773C1 3.02105 1 4 1 4.80179V17L5.44716 14.2973L10 17V4.80179C10 4 9.99331 2.99331 9.5 2.5C9.00669 2.00669 8.5 1.5 7.5 1.5Z" stroke="#4D4D4D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                            </svg>
                                                        </div>
                                                        <div className="flex flex-row items-center">
                                                            <div className="w-[.7rem] h-[1rem]" style={{background: `url(/svg/${blog.upvote_status ? "UpvoteFull.svg" : "Upvote.svg"}) no-repeat`, backgroundSize: `100% 100%`, border: `none`}}></div>
                                                            <p className="font-inter text-[.8rem] text-[#4d4d4d] ml-[.15rem]">{blog.upvote_count}</p>
                                                        </div>
                                                        <div className="flex flex-row items-center">
                                                            <div className="w-[.7rem] h-[1rem]" style={{background: `url(/svg/Comment.svg) no-repeat`, backgroundSize: `100% 100%`, border: `none`}}></div>
                                                            <p className="font-inter text-[.8rem] text-[#4d4d4d] ml-[.15rem]">{blog.comment_count}</p>
                                                        </div>
                                                        <p className="font-inter_light text-[.9rem] text-[#5e5e5e] float-right">{new Date(blog.created_at).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                </div>

                            )}
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}