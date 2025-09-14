'use client';

import { useState, useEffect } from "react";
import { useParams, notFound, useRouter } from "next/navigation";
import WatchlistButton from "@/components/WatchlistButton";
import RateButton from "@/components/RateButton";
import ReviewButton from "@/components/ReviewButton";
import ReviewVoteButton from "@/components/ReviewVoteButton";
import { useUser } from "@/context/UserContext";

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
    in_watchlist: number[];
    user_rating: number | null;
};

type Review = {
    id: number;
    movie_id: number;
    user: string;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
    upvote_count: number;
    downvote_count: number;
    rating_value: number;
    user_vote: number | null;
};

function chunkArray<T>(arr: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
}

function formatNumber(num: number) {
    if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm';
    } else if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
    } else {
        return num.toString();
    }
}


export default function MoviePage(){
    const params = useParams();
    const movieID = params.movieID as string;

    const router = useRouter();
    const { isLoggedIn } = useUser();

    const [loadingMovie, setLoadingMovie] = useState(true);

    const [movie_error, setMovieError] = useState(false);
    const [review_error, setReviewError] = useState(false);
    const [movie, setMovie] = useState<Movie | null>(null);

    const [reviews, setReviews] = useState<Review[]>([]);
    const [cast, setCast] = useState<Actor[]>([]);


    const fetchReviews = async () => {
        try {
            const review_res = await fetch(`/api/review/search?movieID=${movieID}`, {cache: "no-store"});
            
            if (!review_res.ok)
                setReviewError(true);
            else {
                const review_data = await review_res.json();
                setReviews(review_data.message.results);
            }
        } catch (error) {
            setReviewError(true);
        }
    }
    
    const fetchMovie = async () => {
        try {
            const movie_res = await fetch(`/api/movies/movie/get?movieID=${encodeURIComponent(movieID)}`, {cache: "no-store", method: "GET", credentials: "include"});

            if (movie_res.status === 404) notFound();

            if (!movie_res.ok)
                setMovieError(true);
            else {
                const movie_data = await movie_res.json();
                movie_data.message.trailer_path = movie_data.message.trailer_path.replace(/(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([^&\s]+)/,
                "https://www.youtube.com/embed/$1?autoplay=1&mute=1");
                setMovie(movie_data.message);
                setCast(movie_data.message.cast);
            }
            setLoadingMovie(false);
        } catch (error) {
            setMovieError(true);
            setLoadingMovie(false);
        }
    }

    useEffect(() => {
        fetchMovie();
        fetchReviews();
    }, [movieID]);

    const ReviewsChunk = chunkArray(reviews, 3);
    const [currentReviewsChunk, setCurrentReviewsChunk] = useState(0);
    const nextReviewsSlide = () => setCurrentReviewsChunk((prev) => (prev + 1) % ReviewsChunk.length);
    const prevReviewsSlide = () => setCurrentReviewsChunk((prev) => (prev - 1 + ReviewsChunk.length) % ReviewsChunk.length);

    const CastChunk = chunkArray(cast, 6);
    const [currentCastChunk, setCurrentCastChunk] = useState(0);
    const nextCastSlide = () => setCurrentCastChunk((prev) => (prev + 1) % CastChunk.length);
    const prevCastSlide = () => setCurrentCastChunk((prev) => (prev - 1 + CastChunk.length) % CastChunk.length);

    return (
        <>
            {movie_error ? (
                <div className="w-screen h-screen fixed flex justify-center items-center top-0" style={{background: `linear-gradient(to right, #00000099, #00000099),
                linear-gradient(to right, #78590420, #78590420)`}}>
                    <img src="/images/Blurry_colors.jpg" className="opacity-[0.2] w-full h-full"/>
                    <div className="w-[79rem] gap-[.4rem] absolute h-fit flex justify-center p-[0_2rem] mt-[3.2rem] mb-[10rem]">
                        <div className="pt-[1.15rem]">
                            <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                            </svg>
                        </div>
                        <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Movie</p>
                    </div>
                </div>
            ) : (
                movie && !loadingMovie ? (
                    <>
                        <div className="font-inter w-screen h-fit relative flex flex-col items-center gap-[1rem]">
                            <div className="w-screen h-screen relative flex justify-center items-center top-0" style={{background: `linear-gradient(to right, #00000099, #00000099),
            linear-gradient(to right, #78590420, #78590420)`}}>
                                <img src="/images/Blurry_colors.jpg" className="opacity-[0.2] w-full h-full"/>
                                <div className="w-[79rem] absolute h-fit flex flex-col items-left p-[0_2rem] mt-[2rem]">
                                    <p className="font-inter_extra_bold text-[25px] mb-[-0.65rem]">{movie.title}</p>
        
                                    <div className="w-full flex items-center justify-between">
                                        <div className="flex gap-[1rem]">
                                            <p className="font-inter_medium float-left">Movie - {movie.release_date ? movie.release_date.split("-")[0] : "\u2002\u2002\u2002\u2002\u2002"}</p>
                                            {/* <p className="font-inter_italic text-[#a2a2a2]">{movie.genres.map((genre) => genre.name).join(", ")}</p> */}
                                            <p className="font-inter_italic text-[#a2a2a2]">
                                                {movie.genres.map((genre, index) => (
                                                    <span key={genre.genre_id}>
                                                        <span
                                                        onClick={() => router.push(`/movies/tag/${genre.name}`)}
                                                        className="cursor-pointer hover:underline"
                                                        >
                                                            {genre.name}
                                                        </span>
                                                        {index < movie.genres.length - 1 && <span>, </span>}
                                                    </span>
                                                ))}
                                            </p>

                                        </div>
        
                                        <div className="flex flex-row-reverse gap-[1rem] items-center">
                                            <div className="flex items-center">
                                                <RateButton movieID={movie.movie_id} movieTitle={movie.title} reviewRefetch={fetchReviews} movieRefetch={fetchMovie} />
                                            </div>
        
                                            <div className="flex items-center">
                                                <svg width="2.3rem" height="2.3rem" viewBox="0 0 35.8 35.8" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-[0.2rem]">
                                                    <path d="M6.42819 0.873169L5.19509 3.55691C5.02099 3.9358 4.66269 4.19716 4.24872 4.24722L1.6172 4.5654C0.604292 4.68787 0.196633 5.93832 0.942733 6.63424L3.12129 8.66629C3.4268 8.95125 3.56211 9.37459 3.47852 9.78391L2.82721 12.9733C2.62309 13.9729 3.68032 14.7551 4.57647 14.2675L6.94507 12.9787C7.30267 12.7842 7.73453 12.7842 8.09212 12.9787L10.4607 14.2675C11.3569 14.7551 12.4141 13.9729 12.21 12.9733L11.5587 9.78391C11.4751 9.37459 11.6104 8.95125 11.9159 8.66629L14.0945 6.63425C14.8406 5.93832 14.4329 4.68787 13.42 4.5654L10.7885 4.24722C10.3745 4.19716 10.0162 3.9358 9.84211 3.55691L8.609 0.873169C8.18078 -0.0588148 6.85641 -0.0588145 6.42819 0.873169Z" 
                                                    fill="#FEEC30" className="scale-x-[2.3] scale-y-[2.15]"/>
                                                </svg>
                                                <div className="flex flex-col font-inter_medium text-[12px] text-[#F2D8C7]">
                                                    <p> <span className="text-[#ffffff] text-[16px]">{movie.average_rating}</span>/10</p>
                                                    <p className="mt-[-0.4rem]">{formatNumber(movie.rating_count)} reviews</p>
                                                </div>
                                            </div>
        
                                            <p className="font-inter_italic text-[#d2d2d2]">Related blogs</p>
                                            <p onClick={() => router.push(`/movies/movie/${movie.movie_id}/relatedmovies`)} className="cursor-pointer font-inter_italic text-[#d2d2d2]">Related movies</p>
                                        </div>
        
                                    </div>
        
                                    <div className="flex gap-[2.75rem]">
                                        <div className="flex flex-col items-center gap-[0.5rem] ml-[-0.3rem]">
                                            <div className="w-[19.9rem] h-[29.9rem] rounded-[1.5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b1709`}}>
                                                <img className="w-full h-full object-cover" src={movie.poster_path}/>
                                            </div>
        
                                            <WatchlistButton movie_id={movie.movie_id} initialInWatchlist={movie.in_watchlist} isLoggedIn={isLoggedIn} />
                                        </div>
        
                                        <div className="flex flex-col items-center gap-[0.5rem]">
                                            <div className="w-[53.25rem] h-[29.9rem] rounded-[1.5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)] relative" style={{border: `2px solid #3b1709`}}>
                                                {movie.trailer_path ? (
                                                    <iframe
                                                        className="w-[53.25rem] h-[29.9rem] rounded-[1.5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)] relative" style={{border: `2px solid #3b1709`}}
                                                        src={movie.trailer_path}
                                                        title="YouTube video player"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        allowFullScreen>
                                                    </iframe>
                                                ) : (
                                                    <div className="w-[53.25rem] h-[29.9rem] rounded-[1.5rem] gap-[1.5rem] flex items-center justify-center">
                                                        <p className="font-roboto_medium text-[64px] text-[#a2a2a2]">Trailer not found</p>
                                                        <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#A2A2A2"/>
                                                        </svg>

                                                    </div>
                                                )}
                                            </div>
        
                                            <p className="w-[51.875rem] h-[3.125rem] overflow-hidden font-inter_medium text-justify">{movie.overview}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="w-[83rem] h-fit flex flex-col justify-start items-center p-[0_2rem] gap-[1rem]">
                                <div className="w-[88.25rem] h-[2px] bg-[#d4d4d4] rounded-[20rem]"></div>
                                <div className="flex justify-start w-full h-fit flex-col items-start">
                                    <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                                        <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                                        <div onClick={() => router.push(`/movies/movie/${movie?.movie_id}/reviews`)} className="cursor-pointer flex items-center">
                                            <h5 className="text-[1.25rem]/[1.25rem] whitespace-nowrap float-left ">User reviews</h5>
                                            <img src="/svg/Down_arrow.svg" className="float-right m-[0.22rem_0_0_0.3rem] scale-100"/>
                                        </div>
                                        {movie && <ReviewButton movieID={movie.movie_id} movieTitle={movie.title} reviewRefetch={fetchReviews} movieRefetch={fetchMovie}/>}
                                    </div>

                                    <div className="w-[82rem] flex justify-center items-center relative ml-[-1rem]">
                                        {review_error ? (
                                            <div className="flex pb-[1.6rem] gap-[.5rem]">
                                                <div className="pt-[1.15rem]">
                                                    <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#A2A2A2"/>
                                                    </svg>
                                                </div>
                                                <p className="font-roboto_medium text-[56px] text-[#a2a2a2]">Error Loading Reviews</p>
                                            </div>
                                        ) : (
                                            ReviewsChunk.length > 0 ? (
                                                <>
                                                    <div className="w-full relative mt-[-1.25rem] p-[1.25rem] flex justify-start items-center overflow-hidden">
                                                        <div className="w-[300%] flex gap-[3.5rem]" style={{transition: `margin-left 500ms cubic-bezier(0.770, 0.000, 0.175, 1.00)`, marginLeft: `-${currentReviewsChunk === 0 ? currentReviewsChunk * 100 : currentReviewsChunk * 100 + 3.5}%`}}>
                                                            {ReviewsChunk.map((group, groupIndex) => (
                                                                <div key={groupIndex} className="flex gap-[1.9rem]">
                                                                    {group.map((review) => (
                                                                        <div key={review.id} className="w-[25rem] h-[13rem] bg-white relative rounded-[1rem] flex flex-col gap-[.2rem] p-[1.3rem_1.3rem_1.75rem_1.3rem] overflow-hidden shadow-[0_1px_1.25rem_rgba(0,0,0,0.75)] cursor-pointer z-1" style={{border: `3px solid #a2a2a2`}}>
                                                                            <div className="flex gap-[0.2rem] items-center">
                                                                                <svg width="1rem" height="1rem" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                    <path d="M17.0684 1.00391C17.2529 0.636459 17.7783 0.636462 17.9629 1.00391L22.5176 10.0723C22.7456 10.5262 23.1876 10.8336 23.6924 10.8896L33.6631 11.9932C34.0983 12.0414 34.2657 12.5858 33.9326 12.8701L26.1875 19.4785C25.7649 19.8391 25.5764 20.4041 25.6973 20.9463L27.9551 31.0605C28.0468 31.4713 27.6209 31.8047 27.2441 31.6172L18.1836 27.1074C17.7628 26.8981 17.2684 26.8981 16.8477 27.1074L7.78711 31.6172C7.41038 31.8047 6.98449 31.4713 7.07617 31.0605L9.33398 20.9463C9.45489 20.4041 9.26638 19.8391 8.84375 19.4785L1.09863 12.8701C0.765544 12.5858 0.932951 12.0414 1.36816 11.9932L11.3389 10.8896C11.8437 10.8336 12.2857 10.5262 12.5137 10.0723L17.0684 1.00391Z" 
                                                                                    fill="#FEEC30" stroke="#5c2c00"/>
                                                                                </svg>
                                                                                <p className="inter_medium text-[1rem] text-[#4c4c4c]">{review.rating_value}</p>
                                                                                <a href="" className="inter_medium text-[#989898] text-[1rem] ml-[0.1rem]">{review.user}</a>
                                                                                <p className="text-[1rem] text-[#989898] float-right ml-auto">{new Date(review.updated_at).toLocaleDateString()}</p>
                                                                            </div>

                                                                            <p className="font-inter_semi_bold text-[#000000] text-[1.5rem]">{review.title}</p>

                                                                            <p className="font-inter text-[#000000] text-[1.15rem] h-[8rem] overflow-hidden leading-[1.75rem]">
                                                                                {review.content}
                                                                            </p>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="absolute top-0 w-[105%] h-full left-[-2.35rem] flex items-center">
                                                        { currentReviewsChunk > 0 && (
                                                            <button onClick={prevReviewsSlide} className="w-[36.8px] h-[64px] cursor-pointer hover:brightness-[80%] absolute left-0 float-left bg-contain block" style={{background: `url(/svg/Left.svg) no-repeat`}}>
                                                            </button>
                                                        )}

                                                        { currentReviewsChunk < ReviewsChunk.length - 1 && (
                                                            <button onClick={nextReviewsSlide} className="w-[36.8px] h-[64px] cursor-pointer hover:brightness-[80%] absolute right-0 float-right bg-contain block" style={{background: `url(/svg/Right.svg) no-repeat`}}>
                                                            </button>
                                                        )}
                                                    </div>
                                                </>    
                                            ) : (
                                                <div className="pb-[1.6rem]">
                                                    <p className="font-roboto_medium text-[56px] text-[#a2a2a2]">No Reviews</p>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>

                                <div className="w-[88.25rem] h-[2px] bg-[#d4d4d4] rounded-[20rem]"></div>

                                {movie && (
                                    <div className="flex justify-start w-full h-fit flex-col items-start">
                                        <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                                            <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                                            <div onClick={() => router.push(`/movies/movie/${movie.movie_id}/cast`)} className="cursor-pointer flex items-center">
                                                <h5 className="text-[1.25rem]/[1.25rem] whitespace-nowrap float-left">Movie's notable cast</h5>
                                                <img src="/svg/Down_arrow.svg" className="float-right m-[0.22rem_0_0_0.3rem] scale-100"/>
                                            </div>
                                        </div>

                                        <div className="w-[82rem] flex justify-center items-center relative ml-[-1rem]">
                                            <div className="w-full relative mt-[-1.25rem] p-[1.25rem] flex justify-start items-center overflow-hidden">
                                                <div className="w-[300%] flex gap-[3.5rem]" style={{transition: `margin-left 500ms cubic-bezier(0.770, 0.000, 0.175, 1.00)`, marginLeft: `-${currentCastChunk === 0 ? currentCastChunk * 100 : currentCastChunk * 100 + 3.2}%`}}>
                                                    {CastChunk.map((group, groupIndex) => (
                                                        <div key={groupIndex} className="flex gap-[3rem] m-[0_1.75rem]">
                                                            {group.map((cast) => (
                                                                <div key={cast.actor_id} onClick={() => router.push(`/movies/actor/${cast.actor_id}`)} className="w-[10rem] h-[16rem] bg-white rounded-[1rem] overflow-hidden cursor-pointer hover:brightness-[80%] shadow-[0_1px_1.25rem_rgba(0,0,0,0.75)] z-1" style={{border: `3px solid #a2a2a2`}}>
                                                                    <div className="w-full h-[74%] overflow-hidden">
                                                                        {cast.actor_img ? (
                                                                            <img className="w-full h-full object-cover object-[center_20%]" src={cast.actor_img} />
                                                                        ) : (
                                                                            <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                                                <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                                            </svg>
                                                                        )}

                                                                    </div>

                                                                    <div className="p-[0_0.75rem] flex flex-col mt-[.2rem] items-center">
                                                                        <p className="font-inter_semi_bold text-[#000000] leading-none text-[1rem] text-center">{cast.actor_name}</p>
                                    
                                                                        <p className="font-inter text-[#000000] text-[1rem] mt-[.2rem] leading-none text-center">
                                                                            {cast.actor_name.length > 15 ?
                                                                                cast.role_name.length > 15 ?
                                                                                    cast.role_name.slice(0, 15) + '...' :
                                                                                    cast.role_name
                                                                                :
                                                                                cast.role_name.length > 20 ?
                                                                                    cast.role_name.slice(0, 20) + '...' :
                                                                                    cast.role_name
                                                                            }
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="absolute top-0 w-[105%] h-full left-[-2.35rem] flex items-center">
                                                <label className="hover:opacity-[1] cursor-pointer hover:brightness-[80%] none w-[2.3rem] h-[4rem] opacity-[.5]" style={{transition: `opacity 0.2s ease-out`}}></label>
                                                { currentCastChunk > 0 && (
                                                    <button onClick={prevCastSlide} className="w-[36.8px] h-[64px] cursor-pointer hover:brightness-[80%] absolute left-0 float-left bg-contain block" style={{background: `url(/svg/Left.svg) no-repeat`}}>
                                                    </button>
                                                )}

                                                { currentCastChunk < CastChunk.length - 1 && (
                                                    <button onClick={nextCastSlide} className="w-[36.8px] h-[64px] cursor-pointer hover:brightness-[80%] absolute right-0 float-right bg-contain block" style={{background: `url(/svg/Right.svg) no-repeat`}}>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="w-[88.25rem] h-[2px] bg-[#d4d4d4] rounded-[20rem]"></div>

                                {movie && (
                                    <div className="flex justify-start w-full h-fit flex-col items-start">
                                        <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0">
                                            <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                                            <div onClick={() => router.push(`/movies/movie/${movie.movie_id}/cast`)} className="cursor-pointer flex items-center">
                                                <h5 className="text-[1.25rem]/[1.25rem] whitespace-nowrap float-left">Movie's director</h5>
                                                <img src="/svg/Down_arrow.svg" className="float-right m-[0.22rem_0_0_0.3rem] scale-100"/>
                                            </div>
                                        </div>

                                        <div className="w-[82rem] flex justify-center items-center relative ml-[-1rem]">
                                            <div className="w-full relative mt-[-1.25rem] p-[1.25rem] flex justify-start items-center overflow-hidden">
                                                <div className="w-[300%] flex gap-[3.5rem]" style={{transition: `margin-left 500ms cubic-bezier(0.770, 0.000, 0.175, 1.00)`, marginLeft: `-${currentCastChunk === 0 ? currentCastChunk * 100 : currentCastChunk * 100 + 3.2}%`}}>
                                                    <div className="flex gap-[3rem] m-[0_1.75rem]">
                                                        {movie.directors.map((director) => (
                                                            <div key={director.director_id} onClick={() => router.push(`/movies/director/${director.director_id}`)} className="w-[10rem] h-[16rem] bg-white rounded-[1rem] overflow-hidden cursor-pointer hover:brightness-[80%] shadow-[0_1px_1.25rem_rgba(0,0,0,0.75)] z-1" style={{border: `3px solid #a2a2a2`}}>
                                                                <div className="w-full h-[74%] overflow-hidden">
                                                                    {director.img_path ? (
                                                                        <img className="w-full h-full object-cover object-[center_20%]" src={director.img_path} />
                                                                    ) : (
                                                                        <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                            <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                                            <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                                        </svg>
                                                                    )}

                                                                </div>

                                                                <div className="p-[0_0.75rem] h-[3.4rem] flex mt-[.2rem] items-center justify-center">
                                                                    <p className="font-inter_semi_bold text-[#000000] leading-none text-[1rem] text-center">{director.name}</p>
                                                                </div>
                                                            </div>
                                                        ))}

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>

                ) : (
                    <>
                        <div className="w-screen h-screen relative flex justify-center items-center top-0" style={{background: `linear-gradient(to right, #00000099, #00000099),
                linear-gradient(to right, #78590420, #78590420)`}}>
                            <img src="/images/Blurry_colors.jpg" className="opacity-[0.2] w-full h-full"/>
                            <div className="w-[79rem] absolute h-fit flex flex-col items-left p-[0_2rem] mt-[2rem]">
                                <div className="animate-pulse h-[37.5px] w-[15rem] mb-[-0.65rem] rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `1px solid #303030ff`}}></div>

                                <div className="w-full flex mt-[.5rem] items-center justify-between">
                                    <div className="animate-pulse h-[24px] w-[300px] flex gap-[1rem] rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `1px solid #303030ff`}}>
                                    </div>

                                    <div className="animate-pulse h-[40px] w-[450px] flex flex-row-reverse gap-[1rem] items-center rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `1px solid #303030ff`}}>
                                    </div>

                                </div>

                                <div className="flex mt-[.5rem] gap-[2.75rem]">
                                    <div className="flex flex-col items-center gap-[0.5rem] ml-[-0.3rem]">
                                        <div className="animate-pulse w-[19.9rem] h-[29.9rem] rounded-[1.5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #303030ff`}}>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center gap-[0.5rem]">
                                        <div className="animate-pulse w-[53.25rem] h-[29.9rem] rounded-[1.5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)] relative" style={{border: `2px solid #303030ff`}}>
                                            <div className="w-[53.25rem] h-[29.9rem] rounded-[1.5rem] gap-[1.5rem] flex items-center justify-center">
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-[83rem] h-fit flex flex-col justify-start items-center p-[0_2rem] gap-[1rem]">
                            <div className="w-[88.25rem] h-[2px] bg-[#d4d4d4] opacity-50 rounded-[20rem]"></div>
                            <div className="flex justify-start w-full h-fit flex-col items-start">
                                <div className="animate-pulse w-[160px] bg-[#4a4a4a] rounded-sm flex flex-row h-[1.4rem] items-center mb-[1rem] left-0">
                                </div>

                                <div className="w-[82rem] flex justify-center items-center relative ml-[-1rem]">
                                    <div className="animate-pulse p-[1.25rem] h-[248px] w-[1312px] bg-[#3a3a3a] rounded-lg opacity-70">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )
            )}
        </>
    )
}