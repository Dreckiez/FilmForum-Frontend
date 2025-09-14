"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { useNotification } from "@/context/NotificationContext";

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
    backdrop_path: string;
    release_date: string;
    cast: Actor[];
    directors: Director[];
};

interface AddEditMovieProps {
    movieID?: number;
    movieRefetch: () => void;
}

export default function AddEditMovieButton({ movieID, movieRefetch}: AddEditMovieProps){
    const router = useRouter();

    const [modal, setModal] = useState(false);

    const [movie_error, setMovieError] = useState(false);
    const [movie, setMovie] = useState<Movie | null>(null);

    const { addNotification, updateNotification } = useNotification();

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const movie_res = await fetch(`/api/movies/movie/get?movieID=${encodeURIComponent(movieID ?? 0)}`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (!movie_res.ok)
                    setMovieError(true);
                else {
                    const movie_data = await movie_res.json();
                    setMovie(movie_data.message);
                }
            } catch (error) {
                setMovieError(true);
            }
        }

        if (movieID)
            fetchMovie();
    }, [movieID]);

    return (
        <>  
            {movieID ? (
                <button onClick={() => setModal(true)} className="p-[.45rem] bg-[#ffffff30] rounded-[.3rem] m-[0_0.25rem] inline-flex hover:brightness-[75%] hover:cursor-pointer">
                    <svg width="1.15rem" height="1.15rem" viewBox="0 0 11 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.37397 4.25655L10.2203 2.73024C10.3023 2.58651 10.3241 2.41617 10.281 2.25642C10.2378 2.09667 10.1332 1.96049 9.98997 1.87763L7.4312 0.427816C7.28747 0.345802 7.11713 0.323994 6.95738 0.367154C6.79763 0.410314 6.66145 0.514936 6.57859 0.658168L5.71034 2.15147L9.37397 4.25655ZM0.859122 10.6122L1.63513 13.4845L4.50739 12.7084L8.90291 5.05859L5.25464 2.96234L0.859122 10.6122Z" fill="white"/>
                    </svg>

                </button>

            ) : (
                <button onClick={() => setModal(true)} type="button" className="w-[11rem] h-[1.9rem] rounded-[.3rem] bg-[#00000066] flex items-center justify-center gap-[.25rem] hover:cursor-pointer hover:border-[0.1rem_solid_#dddddd]" style={{border: `0.1rem solid #5b5b5b`}}>
                    <svg width="0.75rem" height="" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 7.83333V11.1667C12 11.5203 11.8595 11.8594 11.6095 12.1095C11.3594 12.3595 11.0203 12.5 10.6667 12.5H1.33333C0.979711 12.5 0.640573 12.3595 0.390524 12.1095C0.140476 11.8594 0 11.5203 0 11.1667V1.83333C0 1.47971 0.140476 1.14057 0.390524 0.890524C0.640573 0.640476 0.979711 0.5 1.33333 0.5H4.66667V1.83333H1.33333V11.1667H10.6667V7.83333H12Z" fill="white"/>
                        <path d="M11.9997 3.16667H9.33301V0.5H7.99967V3.16667H5.33301V4.5H7.99967V7.16667H9.33301V4.5H11.9997V3.16667Z" fill="white"/>
                    </svg>
                    <p>Add new movie</p>
                </button>
            )}
           
            {modal && (
                <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                    <div className="w-[75rem] max-h-[90vh] rounded-[1rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)] relative flex flex-col p-[1rem_3rem_6rem_3rem] items-center gap-[1rem]" style={{background: `radial-gradient(circle at center, #5d5d5d, #252525)`, border: `0.1rem solid #4b4b4b`}}>
                        <div className="flex items-center w-full justify-center relative p-[1rem_0] border-b border-[#4b4b4b]">
                            <button onClick={() => setModal(false)} className="cursor-pointer hover:brightness-80 w-fit h-fit p-1 absolute right-[-2.2rem] top-[-0.2rem]">
                                <svg width="1.0625rem" height="1.125rem" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.5 2L15.5 16M15.5 2L1.5 16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                                </svg>
                            </button>

                            <p className="font-inter_bold text-[30px]">Add new movie info</p>
                        </div>

                        <div className="scroll-box flex-1 overflow-y-auto w-[70rem] p-[1rem_5rem] flex flex-col gap-[1rem]">
                            <div className="flex w-full justify-start gap-[7rem]">
                                <div className="flex flex-col gap-[0.5rem]">
                                    <p className="font-inter_bold">Movie poster</p>
                                    <div className="w-[13.5rem] h-[18rem] rounded-[.6rem] bg-cover flex justify-center items-center" style={{border: `0.1rem solid #a2a2a2`, background: `linear-gradient(to right, #191919C0, #191919C0), url(images/grid.png)`}}>
                                        {movie?.poster_path ? (
                                            <img className="w-full h-full object-cover object-center" src={movie.poster_path} alt="Poster" />
                                        ) : (
                                            <svg className="mt-1 ml-1" width="3.312rem" height="3.312rem" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M39.74 31.3965V39.2312H31.9052V44.4543H39.74V52.289H44.9631V44.4543H52.7978V39.2312H44.9631V31.3965H39.74ZM27.4656 47.0659H5.78955C2.91682 47.0659 0.566406 44.7155 0.566406 41.8427V5.28076C0.566406 2.40803 2.91682 0.0576172 5.78955 0.0576172H42.3515C45.2243 0.0576172 47.5747 2.40803 47.5747 5.28076V26.9568C46.0077 26.4345 44.1796 26.1733 42.3515 26.1733C39.4788 26.1733 36.6061 26.9568 34.2557 28.5237L30.5995 23.5617L21.459 35.3138L14.93 27.4791L5.78955 39.2312H26.9433C26.6821 40.0146 26.6821 41.0593 26.6821 41.8427C26.6821 43.6708 26.9433 45.4989 27.4656 47.0659Z" fill="white"/>
                                            </svg>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-[0.5rem]">
                                    <p className="font-inter_bold">Movie backdrop</p>
                                    <div className="w-[32rem] h-[18rem] rounded-[.6rem] bg-cover flex justify-center items-center" style={{border: `0.1rem solid #a2a2a2`, background: `linear-gradient(to right, #191919C0, #191919C0), url(images/grid.png)`}}>
                                        {movie?.backdrop_path ? (
                                            <img className="w-full h-full object-cover object-center" src={movie.backdrop_path} alt="Banner" />
                                        ) : (
                                            <svg className="mt-1 ml-1" width="3.312rem" height="3.312rem" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M39.74 31.3965V39.2312H31.9052V44.4543H39.74V52.289H44.9631V44.4543H52.7978V39.2312H44.9631V31.3965H39.74ZM27.4656 47.0659H5.78955C2.91682 47.0659 0.566406 44.7155 0.566406 41.8427V5.28076C0.566406 2.40803 2.91682 0.0576172 5.78955 0.0576172H42.3515C45.2243 0.0576172 47.5747 2.40803 47.5747 5.28076V26.9568C46.0077 26.4345 44.1796 26.1733 42.3515 26.1733C39.4788 26.1733 36.6061 26.9568 34.2557 28.5237L30.5995 23.5617L21.459 35.3138L14.93 27.4791L5.78955 39.2312H26.9433C26.6821 40.0146 26.6821 41.0593 26.6821 41.8427C26.6821 43.6708 26.9433 45.4989 27.4656 47.0659Z" fill="white"/>
                                            </svg>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex w-full justify-between">
                                <div className="flex flex-col gap-[0.5rem]">
                                    <p className="font-inter_bold">Enter release date</p>
                                    <input readOnly value={movie?.release_date} type="date" className="w-[10rem] rounded-[.3rem] focus:outline-none" style={{border: `0.1rem solid #a2a2a2`}}/>
                                </div>

                                <div className="flex flex-col gap-[0.5rem]">
                                    <div className="flex flex-col gap-[0.5rem]">
                                        <div className="flex flex-col gap-[0.5rem]">
                                            <p className="font-inter_bold">Movie's name</p>
                                            <input readOnly value={movie?.title} type="text" className="w-[39rem] h-[2.75rem] bg-[#3b3b3b] rounded-[.5rem] pl-[1rem] focus:outline-[0.12rem] focus:outline-white" style={{outline: `0.1rem solid #a2a2a2`}} placeholder="Enter movie name"/>
                                        </div>
                                        <div className="flex flex-col gap-[0.5rem]">
                                            <p className="font-inter_bold">Movie's overview</p>
                                            <textarea readOnly value={movie?.overview} className="w-full h-[8.8rem] bg-[#3b3b3b] rounded-[.5rem] p-[1rem] focus:outline-[.12rem] focus:outline-white" style={{outline: `0.1rem solid #a2a2a2`}} placeholder="Enter movie overview"></textarea>
                                        </div>
                                    </div>
                                    <p className="font-inter_bold">Director:</p>
                                    <input readOnly value={movie?.directors.map(d => d.name).join(", ")} type="text" className="w-[39rem] h-[2.75rem] bg-[#3b3b3b] rounded-[.5rem] pl-[1rem] focus:outline-[0.12rem] focus:outline-white" style={{outline: `0.1rem solid #a2a2a2`}} placeholder="Enter director's name"/>

                                    <p className="font-inter_bold">Cast:</p>
                                    <textarea readOnly value={movie?.cast.map(c => c.actor_name).join(", ")} className="w-full h-[8.8rem] bg-[#3b3b3b] rounded-[.5rem] p-[1rem] focus:outline-[.12rem] focus:outline-white" style={{outline: `0.1rem solid #a2a2a2`}} placeholder="Enter info"></textarea>
                                </div>
                            </div>
                        </div>

                        {/* <div className="flex justify-end gap-[0.5rem] p-[1rem_3rem] border-t border-[#4b4b4b]"> */}
                        <div className="flex gap-[0.5rem] right-0 absolute right-[3rem] bottom-5">
                            <button className="flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-75">
                                Submit
                            </button>
                            <button onClick={() => setModal(false)} className="flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-75" style={{border: `1px solid #d9d9d9`}}>
                                Cancel
                            </button>
                        </div>
                    </div>

                </div>
            )}

        </>
    )
}