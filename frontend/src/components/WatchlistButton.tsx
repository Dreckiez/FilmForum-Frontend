"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useWatchlists } from "@/context/WatchlistsContext";
import { useNotification } from "@/context/NotificationContext";

interface WatchlistButtonProps {
  movie_id: number;
  initialInWatchlist: number[];
  isLoggedIn: boolean;
}

export default function WatchlistButton({ movie_id, initialInWatchlist, isLoggedIn}: WatchlistButtonProps){
    const [inWatchlist, setInWatchlist] = useState(initialInWatchlist);
    const router = useRouter();
    const wlref = useRef<HTMLDivElement>(null);

    const { watchlistsMetadata, fetchWLMeta, fetchWL } = useWatchlists();
    const { addNotification, updateNotification } = useNotification();

    const [watchlistModal, setWatchlistModal] = useState(false);

    const [newWLname, setNewWLName] = useState<string>("");

    async function addWatchlist(name: string) {
        const noti = addNotification("Creating Watchlist", "loading");

        const res = await fetch('/api/watchlist/add/watchlist', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ name }),
        })

        const data = await res.json();

        if (data.success) {
            fetchWLMeta();
            updateNotification(noti, {message: "Create Watchlist Successfully", type: "success"});

            setNewWLName("");
        }
        else {
            updateNotification(noti, {message: "Create Watchlist Unsuccessfully", type: "error"});
        }
    }

    useEffect(() => {
        const handler = (e:MouseEvent) => {
            if (wlref.current && !wlref.current.contains(e.target as Node))
                setWatchlistModal(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    async function addtoWatchlist(watchlist_id: number) {
        const noti = addNotification("Adding to Watchlist", "loading");

        const res = await fetch('/api/watchlist/add/movie', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ watchlist_id, movie_id }),
        })

        const data = await res.json();

        if (data.success) {
            fetchWLMeta();
            fetchWL(watchlist_id);
            setInWatchlist(prev => [...prev, watchlist_id])
            updateNotification(noti, {message: "Add to Watchlist Successfully", type: "success"});
        }
        else {
            updateNotification(noti, {message: "Add to Watchlist Unsuccessfully", type: "error"});
        }
    }

    async function removefromWatchlist(watchlist_id: number) {
        const noti = addNotification("Removing from Watchlist", "loading");

        const res = await fetch('/api/watchlist/remove/movie', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ watchlist_id, movie_id}),
        })

        const data = await res.json();

        if (data.success) {
            fetchWLMeta();
            fetchWL(watchlist_id);
            setInWatchlist(inWatchlist.filter(watchlist_ID => watchlist_ID !== watchlist_id))
            updateNotification(noti, {message: "Remove from Watchlist Successfully", type: "success"});
        }
        else {
            updateNotification(noti, {message: "Remove from Watchlist Unsuccessfully", type: "error"});
        }
    }

    function redirectLogin(){
        router.push('/login')
    }

    return (
        <>
            <div>
                <div ref={wlref} className="relative">
                    <button onClick={() => {
                        if (isLoggedIn)
                            setWatchlistModal(!watchlistModal);
                        else
                            redirectLogin();
                    }} className={`${inWatchlist && "float-left block relative"} cursor-pointer hover:brightness-[80%] `}>
                        <img src={inWatchlist.length > 0 ? "/svg/Watchlist_button_clicked.svg" : "/svg/Watchlist_button.svg"} />
                    </button>

                    {watchlistModal && (
                        <div className="scroll-box absolute flex left-[13rem] top-0 flex-col items-center gap-[.5rem] z-5 w-[16rem] h-fit pb-[1rem] max-h-[14rem] overflow-auto bg-[#2b2b2b] rounded-[.5rem] shadow-[0_0_1rem_rgba(0,0,0,0.25)]" style={{border: `1px solid #fff`}}>
                            {watchlistsMetadata && (
                                watchlistsMetadata.map((watchlist) => (
                                    <div key={watchlist.id} className="w-full h-[3.625rem] flex justify-center items-center gap-[.75rem] cursor-pointer hover:brightness-[80%]">
                                        <input onChange={e => e.target.checked ? addtoWatchlist(watchlist.id) : removefromWatchlist(watchlist.id)} type="checkbox" id="wl_element_checkbox" className="scale-[1.25]" checked={inWatchlist.includes(watchlist.id)} ></input>
                                        <label  className="w-[80%] h-full flex justify-between items-center">
                                            <p className="float-left">{watchlist.name}</p>
                                            <div className="h-[3.2rem] w-[2.5rem] rounded-[.25rem] overflow-hidden">
                                                {watchlist.first_poster ? (
                                                    <img className="w-[120%] h-[120%] object-cover object-center block" src={watchlist.first_poster}/>
                                                ) : (
                                                    <svg width="40" height="51.2" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                        <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                    </svg>
                                                )}
                                            </div>
                                        </label>
                                    </div>
                                ))
                            )}

                            <input onChange={(e) => setNewWLName(e.target.value)} onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    addWatchlist(newWLname); // call your function
                                }
                            }} value={newWLname} type="text" placeholder="Add new watchlist" className="sticky w-[12.5rem] h-fit p-[0.5rem_1.5rem] bg-[#00000030] rounded-[50rem] mt-[2rem] text-[#a2a2a2]" style={{border: `2px solid #5b5b5b`}}/>                                

                        </div>
                    )}
                </div>
            </div>
        </>
    )
}