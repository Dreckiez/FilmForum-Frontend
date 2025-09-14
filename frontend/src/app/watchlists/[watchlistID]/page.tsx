"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useWatchlists } from "@/context/WatchlistsContext";
import RemoveMovie from "@/components/RemoveMovieModal";
import { dateDiff } from "@/utils/dateDiff";
import Link from "next/link";
import { useNotification } from "@/context/NotificationContext";
import ProtectedRoute from "@/components/ProtectedRoute";

type Movie = {
    movie_id: number;
    title: string;
    overview: string;
    poster_path: string;
    release_date: string;
    average_rating: number;
    is_watched: boolean;
};

type WLItems = {
    id: number;
    movie: Movie;
};

type Watchlist = {
    id: number;
    name: string;
    user: string;
    items: WLItems[];
    created_at: string;
}

export default function WatchList() {
    const params = useParams();
    const watchlistID = params.watchlistID as string;

    const MovieDivRef = useRef<HTMLDivElement>(null);

    const { watchlists, watchlistsMetadata, fetchWL, fetchWLMeta, removeWL } = useWatchlists();

    const [currentWatchlist, setCurrentWatchlist] = useState<Watchlist | undefined>(undefined);
    const [watchlist_error, setWatchlistError] = useState(false);

    const [deletewatchlist, setDeleteWatchlist] = useState(false);
    const [renamewatchlist, setRenameWatchlist] = useState(false);
    const [gridView, setGridView] = useState(true);
    const [listView, setListView] = useState(false);


    const { addNotification } = useNotification();

    const [newname, setNewName] = useState<string>("")

    const router = useRouter();

    async function handleDeleteWatchlist() {
        const res = await fetch(`/api/watchlist/remove/watchlist?watchlistID=${watchlistID}`, {
            method: 'DELETE',
            credentials: 'include',
        });


        if (res.ok) {
            addNotification("Delete Watchlist Successfully", "success");

            setTimeout(() => {
                const remainingWatchlists = watchlistsMetadata.filter(wl => wl.id !== Number(watchlistID));
                fetchWLMeta();
                removeWL(watchlistID);
                setDeleteWatchlist(false);

                if (remainingWatchlists.length > 0) {
                    router.push(`/watchlists/${remainingWatchlists[0].id}`);
                } else {
                    router.push(`/watchlists`);
                }
            }, 500);
        }
        else {
            addNotification("Delete Watchlist Unsuccessfully", "error");
        }
    }

    async function handleRenameWatchlist(name: string) {
        const res = await fetch('/api/watchlist/rename', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ watchlistID, name }),
        })

        const data = await res.json();

        if (data.success) {
            fetchWLMeta();
            removeWL(watchlistID);
            fetchWL(watchlistID);

            addNotification("Rename Watchlist Successfully", "success");

            setTimeout(() => {
                setRenameWatchlist(false);
            }, 500);
        }
        else {
            addNotification("Rename Watchlist Unsuccessfully", "error");
        }
    }

    async function toggleWatch(movieID: number | string) {
        const res = await fetch('/api/movies/movie/togglewatch', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ movieID }),
        })

        const data = await res.json();

        if (data.success) {
            fetchWLMeta();
            removeWL(watchlistID);
            fetchWL(watchlistID);

            addNotification("Update Watch Status Successfully", "success");
        }
        else {
            addNotification("Update Watch Status Unsuccessfully", "error");
        }
    }

    function goToWatchlist(watchlistID: number) {
        router.push(`/watchlists/${watchlistID}`)
    }

    useEffect(() => {
        if (watchlists.find(watchlist => watchlist.id === Number(watchlistID)) === undefined || JSON.stringify(currentWatchlist) !== JSON.stringify(watchlists.find(watchlist => watchlist.id === Number(watchlistID)))){
            fetchWL(watchlistID);
        }

        setCurrentWatchlist(watchlists.find(watchlist => watchlist.id === Number(watchlistID)));
        
    }, [watchlistID, watchlists]);

    return (
        <>
            <ProtectedRoute>
                {watchlist_error ? (
                    <div className="flex gap-[.4rem] justify-center mt-[20rem]">
                        <div className="pt-[1.15rem]">
                            <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                            </svg>
                        </div>
                        <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Watchlist</p>
                    </div>
                ) : (
                    currentWatchlist ? (
                        <div className="w-screen h-fit flex items-center flex-col font-inter">
                            <div className="w-full h-[12.6875rem] absolute flex justify-center items-center top-0" style={{background: `linear-gradient(to right, #00000066, #00000066), linear-gradient(to right, #2D000099, #2D000099)`}}>
                                <img src="/images/Blurry_colors.jpg" className="opacity-[0.2] w-full h-full"/>
                                <div className="w-[83rem] h-fit absolute flex justify-between items-start p-[0_2rem]">
                                    <div className="pt-[4rem]">
                                        <div className="text-[1.56rem] font-inter_extra_bold">{currentWatchlist.name}</div>
                                        <div className="flex gap-[0.5rem]">
                                            <p>{currentWatchlist.items.length} title</p>
                                            <p>{currentWatchlist.items.filter(item => item.movie.is_watched).length} watched</p>
                                            <p>{currentWatchlist.items.filter(item => !item.movie.is_watched).length} unwatched</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-row-reverse gap-[0.5rem] pt-[8rem] w-fit">
                                        <img onClick={() => setDeleteWatchlist(!deletewatchlist)} src="/svg/Delete.svg" className="cursor-pointer h-[1.15rem] mt-[0.28rem]"/>
                                        
                                        {deletewatchlist && (
                                            <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                                                <div className="w-[37.3rem] h-fit p-[1rem_0] bg-[#2b2b2b] flex items-center justify-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b3b3b`}}>
                                                    <div className="w-[31.25rem] flex flex-col items-center justify-center gap-[1rem] text-center">
                                                        <p className="text-[1.25rem] leading-[1.6rem]">Are you sure you want to delete this watchlist?
                                                        </p>
                                                        <div className="flex gap-[0.5rem] right-0">
                                                            <div onClick={() => setDeleteWatchlist(!deletewatchlist)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `0.1rem solid #d9d9d9`}}>
                                                                Cancel
                                                            </div>
                                                            <div onClick={handleDeleteWatchlist} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
                                                                Confirm
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>  
                                            </div>
                                        )}

                                        <div className="h-[1.3rem] w-[.1rem] bg-white rounded-[1rem]"></div>
                                        
                                        <button onClick={() => setRenameWatchlist(true)}>
                                            <img src="/svg/Rename.svg" className="mb-[0.4rem] cursor-pointer h-[1.3rem]"/>
                                        </button>

                                        {renamewatchlist && (
                                            <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                                                <div className="bg-[#2a2a2a] h-[9.25rem] w-[59.18rem] shadow-[0_0.2rem_12px_rgba(0,0,0,0.5)] rounded-[.6rem]" style={{border: `0.1rem solid #3b3b3b`}}>
                                                    <div className="flex flex-col gap-[1rem] w-full h-full p-[1rem_1.5rem] justify-center items-end">
                                                        <input onChange={(e) => setNewName(e.target.value)} placeholder="Enter new name" className="w-[56rem] h-[3.375rem] rounded-[.6rem] pl-[1rem]" style={{border: `1px solid #5b5b5b`}}></input>
                                                        <div className="flex gap-[0.5rem] right-0">
                                                            <div onClick={() => setRenameWatchlist(!renamewatchlist)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `0.1rem solid #d9d9d9`}}>
                                                                Cancel
                                                            </div>
                                                            <div onClick={() => handleRenameWatchlist(newname)} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
                                                                Confirm
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> 
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="w-[83rem] flex flex-col gap-[5rem] p-[0_2rem] mt-[13rem] relative">
                                <div className="flex float-right absolute ml-auto items-center gap-[.5rem] right-[2rem]">
                                    

                                    <button onClick={() => {
                                        setGridView(!gridView);
                                        setListView(!listView);
                                    }}>
                                        <svg width="2rem" height="2rem" viewBox="0 0 33 33" fill="none" className="cursor-pointer hover:brightness-[80%]">
                                            <circle className={`${listView && "fill-[#a4a4a4]"}`} cx="16.5" cy="16.5" r="16.5"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 23.6693H16.5903" strokeWidth="3" strokeLinecap="round"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 19.1885H25.9999" strokeWidth="3.75" strokeLinecap="round"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 13.8116H16.5903" strokeWidth="3" strokeLinecap="round"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 9.33081H25.9999" strokeWidth="3.75" strokeLinecap="round"/>
                                        </svg>
                                    </button>
                                    
                                    <button onClick={() => {
                                        setGridView(!gridView);
                                        setListView(!listView);
                                    }}>
                                        <svg width="2rem" height="2rem" viewBox="0 0 34 33" fill="none" className="cursor-pointer hover:brightness-[80%]">
                                            <circle className={`${gridView ? "fill-[#a4a4a4]" : "fill-none"}`} cx="17.3193" cy="16.5" r="16.5"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="8" y="7.5" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="15.0098" y="7.5" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="22.0195" y="7.5" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="8" y="17.51" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="15.0098" y="17.51" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="22.0195" y="17.51" width="5" height="8" rx="1"/>
                                        </svg>
                                    </button>

                                    <div className="grid_view">
                                        
                                    </div>

                                </div>

                                {gridView && (
                                    <div ref={MovieDivRef} className="w-[56.615rem] h-fit grid gap-[2rem] absolute left-[2rem] top-[5rem] auto-rows-auto grid-cols-5">
                                        {currentWatchlist.items.map((item) => (
                                            <div key={item.movie.movie_id} className="relative flex flex-col w-[9.875rem] h-[17.5rem] gap-[.2rem] items-center">
                                                <div className="w-full h-[14.75rem] rounded-[1rem] relative overflow-hidden z-1 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                    <Link href={`/movies/movie/${item.movie.movie_id}`}>
                                                        <img src={item.movie.poster_path} />
                                                    </Link>
                                                    <RemoveMovie divref={MovieDivRef} watchlist_id={currentWatchlist.id} movie_id={item.movie.movie_id} movie_title={item.movie.title} />

                                                    <div className="min-w-[4.6rem] h-[1.5rem] absolute flex flex-row items-center bottom-[.75rem] right-[.75rem] rounded-[10rem] z-2 gap-[.4rem] bg-[rgba(0,0,0,0.5)] p-[0_0.4rem_0_0.4rem]">
                                                        <button onClick={() => toggleWatch(item.movie.movie_id)}>
                                                            {item.movie.is_watched ? 
                                                                <img src="/svg/Watch.svg" className="ml-[.05rem] mr-[.1rem] block"/>
                                                            :
                                                                <img src="/svg/Unwatched.svg" className="block ml-[0.05rem]"/>
                                                            }
                                                        </button>
                                                        <div className="flex items-center gap-[0.1rem] h-full">
                                                            <svg width="1rem" height="1rem" viewBox="0 0 15 15" className="h-full fill-[#feec30]">
                                                                <path d="M6.42819 0.873169L5.19509 3.55691C5.02099 3.9358 4.66269 4.19716 4.24872 4.24722L1.6172 4.5654C0.604292 4.68787 0.196633 5.93832 0.942733 6.63424L3.12129 8.66629C3.4268 8.95125 3.56211 9.37459 3.47852 9.78391L2.82721 12.9733C2.62309 13.9729 3.68032 14.7551 4.57647 14.2675L6.94507 12.9787C7.30267 12.7842 7.73453 12.7842 8.09212 12.9787L10.4607 14.2675C11.3569 14.7551 12.4141 13.9729 12.21 12.9733L11.5587 9.78391C11.4751 9.37459 11.6104 8.95125 11.9159 8.66629L14.0945 6.63425C14.8406 5.93832 14.4329 4.68787 13.42 4.5654L10.7885 4.24722C10.3745 4.19716 10.0162 3.9358 9.84211 3.55691L8.609 0.873169C8.18078 -0.0588148 6.85641 -0.0588145 6.42819 0.873169Z"/>
                                                            </svg>
                                                            <p className="font-inter text-[1rem] mt-[0.1rem]">{item.movie.average_rating}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Link href={`/movies/movie/${item.movie.movie_id}`}>
                                                    <p className="text-center text-[rgba(217,217,217,0.6)] leading-none">{item.movie.title}</p>
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                )}


                                {listView && (
                                    <div >
                                        {currentWatchlist.items.map((item) => (
                                            <div ref={MovieDivRef} key={item.movie.movie_id} className="mb-[.85rem] w-[55rem] h-[6.7rem] bg-white rounded-[1rem] gap-[2rem] relative top-[5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #a2a2a2`}}>
                                                <Link href={`/movies/movie/${item.movie.movie_id}`}>
                                                    <div className="absolute left-0 h-full">
                                                        <img src={item.movie.poster_path} className="w-full h-full object-cover object-center block"/>
                                                    </div>
                                                </Link>
                                                <div className="ml-[.5rem] absolute left-[4.5rem] flex flex-col gap-[0.05rem] top-[0.05rem]">
                                                    <RemoveMovie divref={MovieDivRef} watchlist_id={currentWatchlist.id} movie_id={item.movie.movie_id} movie_title={item.movie.title} />
                                                    <Link href={`/movies/movie/${item.movie.movie_id}`}>
                                                        <p className="font-inter_semi_bold text-[1.25rem] text-[#000000]">{item.movie.title} <span className="font-inter_light text-[#a2a2a2]">(2025)</span></p>
                                                    </Link>
                                                    <div className="flex gap-[0.2rem] items-center">
                                                        <svg width="1rem" height="1rem" viewBox="0 0 15 15" fill="#000000" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M6.42819 0.873169L5.19509 3.55691C5.02099 3.9358 4.66269 4.19716 4.24872 4.24722L1.6172 4.5654C0.604292 
                                                            4.68787 0.196633 5.93832 0.942733 6.63424L3.12129 8.66629C3.4268 8.95125 3.56211 9.37459 3.47852 9.78391L2.82721 
                                                            12.9733C2.62309 13.9729 3.68032 14.7551 4.57647 14.2675L6.94507 12.9787C7.30267 12.7842 7.73453 12.7842 8.09212 12.9787L10.4607 
                                                            14.2675C11.3569 14.7551 12.4141 13.9729 12.21 12.9733L11.5587 9.78391C11.4751 9.37459 11.6104 8.95125 11.9159 8.66629L14.0945 
                                                            6.63425C14.8406 5.93832 14.4329 4.68787 13.42 4.5654L10.7885 4.24722C10.3745 4.19716 10.0162 3.9358 9.84211 3.55691L8.609 0.873169C8.18078 
                                                            -0.0588148 6.85641 -0.0588145 6.42819 0.873169Z" fill="#FEEC30" stroke="#2b2b2b"/>
                                                        </svg>
                                                        <p className="text-[#000000]">{item.movie.average_rating}</p>
                                                        <img onClick={() => toggleWatch(item.movie.movie_id)} src={item.movie.is_watched ? "/svg/watchlist/Watch_2.svg" : "/svg/watchlist/Watch_1.svg"} className="ml-[0.75rem] mb-[0.2rem] cursor-pointer hover:brightness-[80%]"/>
                                                    </div>
                                                    <Link href={`/movies/movie/${item.movie.movie_id}`}>
                                                        <p className="font-inter_light text-[#020202] leading-[1.3rem]">{item.movie.overview.length > 200 ? item.movie.overview.slice(0, 200).concat("...") : item.movie.overview}</p>
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="absolute flex flex-col gap-[.625rem] right-[2rem] top-[2.9rem] items-center">
                                    <p>Your other watchlists</p>
                                        {watchlistsMetadata && (
                                            <>
                                                {watchlistsMetadata.map((watchlist) => (
                                                    <div key={watchlist.id} onClick={() => goToWatchlist(watchlist.id)} className="cursor-pointer hover:brightness-[80%] w-[17rem] h-[5.81rem] bg-[#00000033] rounded-[.75rem] overflow-hidden relative" style={{border: `1px solid #ffffff`}}>
                                                        <div className="p-[0.9rem_5rem_1rem_0.75rem]">
                                                            <p className="text-[1rem] text-white mb-[.75rem] leading-none">{watchlist.name}</p>
                                                            <p className="text-[.85rem] text-[#a2a2a2]">{watchlist.created_at === watchlist.updated_at ? `Created ${dateDiff(watchlist.created_at)}`  : `Updated ${dateDiff(watchlist.created_at)}`} ago</p>
                                                        </div>
                                                        <div className="absolute right-0 top-0 w-[4.61rem] h-full">
                                                            <img className="w-full h-full object-cover object-center block" src={watchlist.first_poster}/>
                                                        </div>
                                                    </div>
                                                ))}
                                            </>
                                        )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="w-screen h-fit flex items-center flex-col font-inter">
                            <div className="w-full h-[12.6875rem] absolute flex justify-center items-center top-0" style={{background: `linear-gradient(to right, #00000066, #00000066), linear-gradient(to right, #2D000099, #2D000099)`}}>
                                <img src="/images/Blurry_colors.jpg" className="opacity-[0.2] w-full h-full"/>
                                <div className="w-[83rem] h-fit absolute flex justify-between items-start p-[0_2rem]">
                                    <div className="pt-[4rem]">
                                        <div className="text-[1.56rem] font-inter_extra_bold h-[2.375rem] w-[14rem] bg-[#3b3b3b]"></div>
                                        <div className="flex gap-[0.5rem]">
                                            <div className="h-[1.5rem] w-[2.375rem] bg-[#3b3b3b]"></div>
                                            <div className="h-[1.5rem] w-[4.875rem] bg-[#3b3b3b]"></div>
                                            <div className="h-[1.5rem] w-[5.75rem] bg-[#3b3b3b]"></div>
                                        </div>
                                    </div>

                                    <div className="flex flex-row-reverse gap-[0.5rem] pt-[8rem] w-fit">
                                        <img src="/svg/Delete.svg" className="cursor-pointer h-[1.15rem] mt-[0.28rem]"/>
                                        
                                        <div className="h-[1.3rem] w-[.1rem] bg-white rounded-[1rem]"></div>
                                        
                                        <button>
                                            <img src="/svg/Rename.svg" className="mb-[0.4rem] cursor-pointer h-[1.3rem]"/>
                                        </button>

                                    </div>
                                </div>
                            </div>
                            <div className="w-[83rem] flex flex-col gap-[5rem] p-[0_2rem] mt-[13rem] relative">
                                <div className="flex float-right absolute ml-auto items-center gap-[.5rem] right-[2rem]">
                                    

                                    <button onClick={() => {
                                        setGridView(!gridView);
                                        setListView(!listView);
                                    }}>
                                        <svg width="2rem" height="2rem" viewBox="0 0 33 33" fill="none" className="cursor-pointer hover:brightness-[80%]">
                                            <circle className={`${listView && "fill-[#a4a4a4]"}`} cx="16.5" cy="16.5" r="16.5"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 23.6693H16.5903" strokeWidth="3" strokeLinecap="round"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 19.1885H25.9999" strokeWidth="3.75" strokeLinecap="round"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 13.8116H16.5903" strokeWidth="3" strokeLinecap="round"/>
                                            <path className={`${listView ? "stroke-white" : "stroke-[#4d4d4d]"}`} d="M7.18066 9.33081H25.9999" strokeWidth="3.75" strokeLinecap="round"/>
                                        </svg>
                                    </button>
                                    
                                    <button onClick={() => {
                                        setGridView(!gridView);
                                        setListView(!listView);
                                    }}>
                                        <svg width="2rem" height="2rem" viewBox="0 0 34 33" fill="none" className="cursor-pointer hover:brightness-[80%]">
                                            <circle className={`${gridView ? "fill-[#a4a4a4]" : "fill-none"}`} cx="17.3193" cy="16.5" r="16.5"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="8" y="7.5" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="15.0098" y="7.5" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="22.0195" y="7.5" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="8" y="17.51" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="15.0098" y="17.51" width="5" height="8" rx="1"/>
                                            <rect className={`${gridView ? "fill-white" : "fill-[#4d4d4d]"}`} x="22.0195" y="17.51" width="5" height="8" rx="1"/>
                                        </svg>
                                    </button>

                                    <div className="grid_view">
                                        
                                    </div>

                                </div>

                                {gridView && (
                                    <div className="w-[56.615rem] h-fit grid gap-[2rem] absolute left-[2rem] top-[5rem] auto-rows-auto grid-cols-5">
                                        {Array.from({ length: 5 }, (_, index) => (
                                            <div key={index} className="relative flex flex-col w-[9.875rem] h-[17.5rem] gap-[.2rem] items-center">
                                                <div className="w-full h-[14.75rem] rounded-[1rem] relative overflow-hidden z-1 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                    <div className="h-[9.875rem] w-[14.8125rem] bg-[#3b3b3b]" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}


                                {listView && (
                                    <div >
                                        {Array.from({ length: 5 }, (_, index) => (
                                            <div key={index} className="mb-[.85rem] w-[55rem] h-[6.7rem] bg-[#3b3b3b] rounded-[1rem] gap-[2rem] relative top-[5rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #a2a2a2`}}>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="absolute flex flex-col gap-[.625rem] right-[2rem] top-[2.9rem] items-center">
                                    <p>Your other watchlists</p>
                                        {Array.from({ length: 2 }, (_, index) => (
                                            <div key={index} className="cursor-pointer hover:brightness-[80%] w-[17rem] h-[5.81rem] bg-[#3b3b3b] rounded-[.75rem] overflow-hidden relative" style={{border: `1px solid #ffffff`}}>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                    )
                )}

            </ProtectedRoute>
        </>
    )
}