"use client";

import { useParams, notFound, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Reviewtemp } from "@/utils/temp";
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
    in_watchlist: boolean;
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

export default function MovieReviewsLists(){
    const params = useParams();
    const movieID = params.movieID as string;

    const router = useRouter();

    const [reviews, setReviews] = useState<Review[]>([]);
    const [review_error, setReviewError] = useState(false);

    const [movie, setMovie] = useState<Movie | null>(null);

    const [expanded, setExpanded] = useState<Record<string, boolean>>({});

    const { isLoggedIn } = useUser();

    const toggle = (id: number | string) => {
        setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
    };


    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const movie_res = await fetch(`/api/movies/movie/get?movieID=${encodeURIComponent(movieID)}`, {cache: "no-store", method: "GET"});

                if (movie_res.status === 404) notFound();

                if (!movie_res.ok){
                    // setReviewError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setMovie(movie_data.message);
                }
            } catch (error) {
                // setReviewError(true);
            }
        }

        const fetchReviews = async () => {
            try {
                const review_res = await fetch(`/api/review/search?movieID=${movieID}`, {cache: "no-store"});
                
                if (!review_res.ok) {
                    // setReviewError(true);
                    setReviews(Reviewtemp);
                }
                else {
                    const review_data = await review_res.json();
                    setReviews(review_data.message.results);
                }
            } catch (error) {
                setReviews(Reviewtemp);
                // setReviewError(true);
            }
        }

        fetchReviews();
        fetchMovie();
    }, [movieID]);

    return (
        <>
            {review_error ? (
                <div className="flex gap-[.4rem] justify-center mt-[20rem]">
                    <div className="pt-[1.15rem]">
                        <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                        </svg>
                    </div>
                    <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Reviews</p>
                </div>
            ) : (
                reviews && (
                    <div className="flex flex-col items-center gap-[1.5rem]">
                        <div className="relative w-screen h-[20rem] flex flex-col justify-center items-center pt-[5rem] mb-[1rem] overflow-hidden before:content-[''] before:absolute before:inset-0 before:bg-cover before:blur-[1.25rem] before:brightness-[.25] before:z-0 before:bg-no-repeat before:bg-center before:bg-[lenght:40%] before:bg-[image:var(--backdrop-custom)]" style={{'--backdrop-custom': `url(${movie?.poster_path})`} as React.CSSProperties}>
                            <div className="cursor-pointer absolute flex items-center justify-center top-[5rem]">
                                <svg width="1rem" height="1rem" viewBox="0 0 20 25" className="mt-[0.2rem]" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18.25 23.5L2.25 12.5L18.25 1.5"
                                    stroke="#FF7104" strokeWidth="7" strokeLinecap="round" transform="scale(0.6, 0.8)" strokeLinejoin="round"/>
                                </svg>

                                <div onClick={() => router.push(`/movies/movie/${movieID}`)} className="z-1 mr-[70rem] font-inter_bold">Back</div>
                            </div>
                            <p className="font-inter_bold text-[30px] z-1">Reviews for: {movie?.title}</p>
                            <img className="z-1 filter-none w-[8rem] h-[12rem] rounded-[.75rem]" style={{border: `2px solid #fff`}} src={movie?.poster_path}/>
                        </div>

                        {reviews.length > 0 ? (
                            reviews.map((review) => (
                                <>
                                    <div key={review.id} className="w-[45rem] max-h-[16rem] bg-white relative rounded-[.5rem] flex flex-col gap-[.2rem] p-[1.3rem_1.3rem_2rem_1.3rem] overflow-hidden shadow-[0_1px_1rem_rgba(0,0,0,0.75)] z-1" style={{outline: `3px solid #000`}}>
                                        <div className="flex gap-[0.2rem] items-center">
                                            <svg width="1rem" height="1rem" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M17.0684 1.00391C17.2529 0.636459 17.7783 0.636462 17.9629 1.00391L22.5176 10.0723C22.7456 10.5262 23.1876 10.8336 23.6924 10.8896L33.6631 11.9932C34.0983 12.0414 34.2657 12.5858 33.9326 12.8701L26.1875 19.4785C25.7649 19.8391 25.5764 20.4041 25.6973 20.9463L27.9551 31.0605C28.0468 31.4713 27.6209 31.8047 27.2441 31.6172L18.1836 27.1074C17.7628 26.8981 17.2684 26.8981 16.8477 27.1074L7.78711 31.6172C7.41038 31.8047 6.98449 31.4713 7.07617 31.0605L9.33398 20.9463C9.45489 20.4041 9.26638 19.8391 8.84375 19.4785L1.09863 12.8701C0.765544 12.5858 0.932951 12.0414 1.36816 11.9932L11.3389 10.8896C11.8437 10.8336 12.2857 10.5262 12.5137 10.0723L17.0684 1.00391Z" 
                                                fill="#FEEC30" stroke="#5c2c00"/>
                                            </svg>
                                            <p className="font-inter_medium text-[1rem] text-[#4c4c4c]">{review.rating_value}</p>
                                            <a href="" className="font-inter_medium text-[#989898] text-[1rem] ml-[0.1rem]">{review.user}</a>
                                            <p className="text-[1rem] text-[#989898] float-right ml-auto">{new Date(review.updated_at).toLocaleDateString()}</p>
                                        </div>
                                
                                        <p className="font-inter_semi_bold text-[#000000] text-[1.5rem]">{review.title}</p>
                                
                                        <p className={`${expanded[review.id] ? "max-h-full" : ""} font-inter text-[#000000] text-[1.15rem] h-[8rem] w-[42.5rem] overflow-hidden leading-[1.75rem]`}>
                                            {review.content}
                                        </p>

                                        <div className="absolute bottom-3 z-1 cursor-pointer flex gap-[1rem] items-center">
                                            <div className="w-fit h-fit px-[0.4rem] py-[0.4rem]">
                                                <svg width="0.8125rem" height="0.45rem" viewBox="0 0 13 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11.5 1L6.5 6L1.5 0.999999" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </div>

                                            <div className="w-fit h-fit px-[0.4rem] py-[0.4rem]">
                                                <svg width="0.8125rem" height="0.45rem" viewBox="0 0 13 7" fill="none" >
                                                    <path d="M1.5 6L6.5 1L11.5 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </div>
                                            
                                            <ReviewVoteButton reviewID={review.id} isLoggedIn={isLoggedIn}></ReviewVoteButton>

                                            {/* <input type='radio' name="vote" id="up" hidden/>
                                            <input type='radio' name="vote" id="down" hidden/>
                                            <label htmlFor="up" className="peer-checked:hidden flex items-center gap-[0.25rem]">
                                                <svg width="0.875rem" height="0.75rem" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg" className="up scale-[1.2]">
                                                    <path d="M7.12927 0.714355C6.49997 0.714355 1.375 7.38939 1.375 7.99621C1.375 8.60303 3.26289 10.4235 3.89218 10.4235C4.52148 10.4235 6.49997 6.10832 7.12927 6.10832C7.75856 6.10832 9.91615 10.4235 10.5454 10.4235C11.1747 10.4235 13.0626 8.60303 13.0626 7.99621C13.0626 7.38939 7.75856 0.714355 7.12927 0.714355Z" 
                                                    stroke="#6b6b6b" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                <p>{review.upvote_count}</p>
                                            </label>

                                            <label htmlFor="down" className="peer-checked:block hidden flex items-center gap-[0.25rem]">
                                                <svg width="0.875rem" height="0.75rem" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg" className="down rotate-180 scale-[1.2]">
                                                    <path d="M7.12927 0.714355C6.49997 0.714355 1.375 7.38939 1.375 7.99621C1.375 8.60303 3.26289 10.4235 3.89218 10.4235C4.52148 10.4235 6.49997 6.10832 7.12927 6.10832C7.75856 6.10832 9.91615 10.4235 10.5454 10.4235C11.1747 10.4235 13.0626 8.60303 13.0626 7.99621C13.0626 7.38939 7.75856 0.714355 7.12927 0.714355Z" 
                                                    stroke="#6b6b6b" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                <p>{review.downvote_count}</p>
                                            </label> */}
                                        </div>
                                    </div>
                                </>
                            ))
                        ) : (
                            <div className="pb-[1.6rem]">
                                <p className="font-roboto_medium text-[56px] text-[#a2a2a2]">No Reviews</p>
                            </div>
                        )}
                    </div>
                )
            )}
        </>
    )
}