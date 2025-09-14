'use client';

import { notFound, useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "@/styles/Movie.module.css"

type Genre = {
    genre_id: number;
    name: string;
}

type Director = {
    director_id: number;
    name: string;
    img_path: string;
}

type ActorInfo = {
    actor_id: number;
    name: string;
    img_path: string;
    bio: string;
    notable_works: Movie[];
    gender: string;
    birthday: string;
    birthplace: string;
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

export default function ActorPage(){
    const params = useParams();
    const actorID = params.actorID as string;

    const router = useRouter();

    const [gridView, setGridView] = useState(true);
    const [listView, setListView] = useState(false);
    
    const [actor, setActor] = useState<ActorInfo | null>(null);
    const [actor_error, setActorError] = useState(false);
    const [movie, setMovie] = useState<Movie[]>([]);
    const [movie_error, setMovieError] = useState(false);

    useEffect(() => {
        const fetchActor = async () => {
            try {
                const actor_res = await fetch(`/api/movies/actor/get?actorID=${actorID}`, {cache: "no-store", method: "GET"});
    
                if (actor_res.status === 404) notFound();
    
                if (!actor_res.ok)
                    setActorError(true);
                else {
                    const actor_data = await actor_res.json();
                    setActor(actor_data.message);
                }
            } catch (error) {
                setActorError(true);
            }
        }

        const fetchActorMovie = async () => {
            try {
                const movie_res = await fetch(`/api/movies/movie/search?actorID=${actorID}`, {cache: "no-store", method: "GET"});
    
                if (movie_res.status === 404) notFound();
    
                if (!movie_res.ok)
                    setMovieError(true);
                else {
                    const movie_data = await movie_res.json();
                    setMovie(movie_data.message.results.sort((a: Movie, b: Movie) => Number(b.release_date?.split("-")[0]) - Number(a.release_date?.split("-")[0])));
                }
            } catch (error) {
                setMovieError(true);
            }
        }

        fetchActor();
        fetchActorMovie();
    }, [actorID]);

    return (
        <>
            {actor_error ? (
                <div className="w-screen flex flex-col items-center gap-[1.5rem]">
                    <div className={`w-[79rem] flex justify-center ${styles.top_wrapper} ${styles.top_wrapper_error}`}>
                            <div className="flex gap-[.4rem] justify-center mt-[20rem]">
                                <div className="pt-[1.15rem]">
                                    <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                    </svg>
                                </div>
                                <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Actor</p>
                            </div>
                    </div>
                </div>
            ) : (
                actor && (
                    <>
                        <div className="w-screen h-fit flex flex-col items-center p-[0_2rem] gap-[1.5rem]">
                            <div className={`w-[79rem] h-[45rem] flex justify-between items-center ${styles.top_wrapper}`} >
                                <div className="w-[21.125rem] h-[30rem] rounded-[1.2rem] shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] overflow-hidden">
                                    <img className="w-full h-ful object-cover object-center" src={actor.img_path}/>
                                </div>
                                <div className="flex flex-col w-[50rem] gap-[0.75rem]">
                                    <p className="font-inter_bold text-[30px] border-[#000000]">{actor.name} <span className="font-inter_medium text-[#9d9d9d]">- actor</span></p>
                                    <p className="font-inter_semi_bold text-[20px]">Biography</p>
                                    <p className="scroll-box h-[8.25rem] font-inter text-[16px] text-[#dddddd] overflow-y-auto pr-2 leading-[1.9rem] whitespace-pre-line">
                                        {actor.bio.replace(/\\n/g, '\n')}
                                    </p>

                                    <p className="font-inter_semi_bold text-[20px]">Most notable works</p>
                                    <div className="grid grid-cols-5 gap-[1.5rem]">
                                        {actor.notable_works.map((movie) => (
                                            <div onClick={() => router.push(`/movies/movie/${movie.movie_id}`)} key={movie.movie_id} className="cursor-pointer w-[8.125rem] h-[13.25rem] flex flex-col items-center">
                                                <img className="w-full h-[90%] object-cover object-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" src={movie.poster_path}/>
                                                <p className="text-[#a2a2a2] text-[14px] mt-[.2rem] text-center">{movie.title}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between w-[79rem] mt-[-0.7rem]">
                                <div className="flex flex-col gap-[1.2rem]">
                                    <p className="font-inter_bold text-[25px]">Personal info</p>
                                    <div>
                                        <p className="font-inter_semi_bold text-[18px] mb-[.2rem]">Name</p>
                                        <p className="font-inter text-[16px] text-[#a4a4a4]">{actor.name}</p>
                                    </div>

                                    <div>
                                        <p className="font-inter_semi_bold text-[18px] mb-[.2rem]">Gender</p>
                                        <p className="font-inter text-[16px] text-[#a4a4a4]">{actor.gender ? actor.gender.charAt(0).toUpperCase() + actor.gender.slice(1) : ""}</p>
                                    </div>

                                    <div>
                                        <p className="font-inter_semi_bold text-[18px] mb-[.2rem]">Birthday</p>
                                        <p className="font-inter text-[16px] text-[#a4a4a4]">{actor.birthday}</p>
                                    </div>

                                    <div>
                                        <p className="font-inter_semi_bold text-[18px] mb-[.2rem]">Birthplace</p>
                                        <p className="font-inter text-[16px] text-[#a4a4a4]">{actor.birthplace}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col w-[50rem]">
                                    <div className="flex items-center gap-[0.5rem]">
                                        <p className="font-inter_semi_bold text-[25px]">Movies</p>
                                        <svg width="1.1rem" height="1.375rem" className="mt-[0.2rem]" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M15.75 1.22222V2.44444H13.5V1.22222C13.5 0.55 12.9938 0 12.375 0H5.625C5.00625 0 4.5 0.55 4.5 1.22222V2.44444H2.25V1.22222C2.25 0.55 1.74375 0 1.125 0C0.50625 0 0 0.55 0 1.22222V20.7778C0 21.45 0.50625 22 1.125 22C1.74375 22 2.25 21.45 2.25 20.7778V19.5556H4.5V20.7778C4.5 21.45 5.00625 22 5.625 22H12.375C12.9938 22 13.5 21.45 13.5 20.7778V19.5556H15.75V20.7778C15.75 21.45 16.2563 22 16.875 22C17.4937 22 18 21.45 18 20.7778V1.22222C18 0.55 17.4937 0 16.875 0C16.2563 0 15.75 0.55 15.75 1.22222ZM4.5 17.1111H2.25V14.6667H4.5V17.1111ZM4.5 12.2222H2.25V9.77778H4.5V12.2222ZM4.5 7.33333H2.25V4.88889H4.5V7.33333ZM15.75 17.1111H13.5V14.6667H15.75V17.1111ZM15.75 12.2222H13.5V9.77778H15.75V12.2222ZM15.75 7.33333H13.5V4.88889H15.75V7.33333Z" 
                                            fill="#FF7104"/>
                                        </svg>
                                        
                                        {/* List View */}
                                        <button onClick={() => {
                                            setGridView(false);
                                            setListView(true);
                                        }} className="ml-[38rem]">
                                            <svg width="2rem" height="2rem" viewBox="0 0 33 33" fill="none" className="cursor-pointer hover:brightness-[80%]">
                                                <circle className={`${listView && "fill-[#a4a4a4]"}`} cx="16.5" cy="16.5" r="16.5"/>
                                                <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 23.6693H16.5903" strokeWidth="3" strokeLinecap="round"/>
                                                <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 19.1885H25.9999" strokeWidth="3.75" strokeLinecap="round"/>
                                                <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 13.8116H16.5903" strokeWidth="3" strokeLinecap="round"/>
                                                <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 9.33081H25.9999" strokeWidth="3.75" strokeLinecap="round"/>
                                            </svg>
                                        </button>
                                        
                                        <button onClick={() => {
                                            setGridView(true);
                                            setListView(false);
                                        }}>
                                            <svg width="34" height="33" viewBox="0 0 34 33" fill="none" xmlns="http://www.w3.org/2000/svg" className="clickable">
                                                <circle className={`${gridView ? "fill-[#a4a4a4]" : "fill-none"}`} cx="17.3193" cy="16.5" r="16.5" fill="#A4A4A4"/>
                                                <path className={`${gridView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M8.95801 9.33075H25.7773M8.95801 16.5H25.7773M8.95801 23.6692H25.7773" strokeWidth="3.5" strokeLinecap="round"/>
                                            </svg>
                                        </button>
                                    </div>

                                    <div className="w-full h-fit p-[2rem_1rem] rounded-[.4rem] flex flex-col items-center gap-[2rem]" style={{border: `1px solid #a2a2a2`}}>
                                        {movie_error ? (
                                            <div className="flex gap-[.5rem]">
                                                <div className="pt-[1.15rem]">
                                                    <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#A2A2A2"/>
                                                    </svg>
                                                </div>
                                                <p className="font-roboto_medium text-[56px] text-[#a2a2a2]">Error Loading Movies</p>
                                            </div>
                                        ) : (
                                            movie && (
                                                movie.map((movie) => (
                                                    <div onClick={() => router.push(`/movies/movie/${movie.movie_id}`)} key={movie.movie_id} className="cursor-pointer w-full h-fit flex flex-col">
                                                        <div className="flex items-center gap-[.7rem] w-full overflow-hidden">
                                                            <p className="font-inter_light text-[#a4a4a4]" style={{display: `-webkit-box`, WebkitLineClamp: `1`, WebkitBoxOrient: `vertical`}}>{movie.release_date ? movie.release_date.split("-")[0] : "\u2002\u2002\u2002\u2002\u2002"}</p>
    
                                                            <div className="w-[3rem] h-[4.5rem] rounded-[.2rem] overflow-hidden">
                                                                <img className="w-full h-full object-cover object-center" src={movie.poster_path} />
                                                            </div>
    
                                                            <div className="w-8/10">
                                                                <p style={{display: `-webkit-box`, WebkitLineClamp: `1`, WebkitBoxOrient: `vertical`}} className="font-inter_semi_bold overflow-hidden">{movie.title}</p>
    
                                                                <div className="flex items-center gap-[0.2rem]">
                                                                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path d="M7.55005 0.967244L5.92279 4.49296C5.77735 4.80808 5.47892 5.02526 5.13434 5.06674L1.59969 5.4922C0.754262 5.59397 0.414749 6.6384 1.03875 7.21783L3.89198 9.86726C4.14792 10.1049 4.26132 10.4589 4.19114 10.801L3.35082 14.8976C3.18007 15.7299 4.05956 16.3825 4.8067 15.9778L7.98172 14.258C8.27885 14.097 8.63716 14.097 8.93429 14.258L12.1093 15.9778C12.8565 16.3825 13.7359 15.7299 13.5652 14.8976L12.7249 10.801C12.6547 10.4589 12.7681 10.1049 13.024 9.86726L15.8773 7.21783C16.5013 6.6384 16.1618 5.59397 15.3163 5.4922L11.7817 5.06674C11.4371 5.02526 11.1387 4.80808 10.9932 4.49296L9.36597 0.967245C9.00846 0.192656 7.90755 0.192655 7.55005 0.967244Z" 
                                                                        fill="#FEEC30" stroke="#4D4D4D" strokeWidth="0.5"/>
                                                                    </svg>
                                                                    <p style={{display: `-webkit-box`, WebkitLineClamp: `1`, WebkitBoxOrient: `vertical`}} className="float-right">{movie.average_rating}</p>
                                                                </div>
    
                                                                <p style={{display: `-webkit-box`, WebkitLineClamp: `1`, WebkitBoxOrient: `vertical`}} className="font-inter_italic text-[14px] text-[#d9d9d9]">As {movie.cast.find(actor => actor.actor_id === Number(actorID))?.role_name ?? "Unknown"}</p>
                                                            </div>
                                                        </div>
    
                                                        {listView && (
                                                            <p style={{display: `-webkit-box`, WebkitLineClamp: `1`, WebkitBoxOrient: `vertical`}} className="font-inter text-[14px] text-[#d9d9d9] text-wrap max-h-[5rem] overflow-hidden ml-[3rem] pt-[.3rem] none">{movie.overview}</p>
                                                        )}
                                                    </div>
                                                ))
                                            )
                                        )}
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