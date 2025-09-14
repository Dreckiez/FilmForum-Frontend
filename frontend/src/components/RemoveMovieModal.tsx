"use client";

import { RefObject, useState } from "react";
import { createPortal } from "react-dom";
import { useNotification } from "@/context/NotificationContext";
import { useWatchlists } from "@/context/WatchlistsContext";

interface RemoveMovieProps {
    movie_title: string;
    movie_id: number;
    watchlist_id: number;
    divref: RefObject<HTMLDivElement | null>;
}

export default function RemoveMovie({watchlist_id, movie_id, movie_title, divref}: RemoveMovieProps){
    const [removeModal, setRemoveModal] = useState(false);

    const { addNotification, updateNotification } = useNotification();
    const { fetchWL, fetchWLMeta } = useWatchlists();

    const handleRemoveMovie = async () => {
        const noti = addNotification("Removing Movie from Watchlist", "loading");

        const res = await fetch('/api/watchlist/remove/movie', {
            method: "POST",
            body: JSON.stringify({ watchlist_id, movie_id }),
            credentials: "include",
        });

        if (res.ok) {
            fetchWL(watchlist_id);
            fetchWLMeta();
            updateNotification(noti, {message: "Remove Movie Successfully", type: "success"});

            setTimeout(() => {
                setRemoveModal(!removeModal);
            }, 500);
        }
        else {
            updateNotification(noti, {message: "Remove Movie Unsuccessfully", type: "error"});
        }
    };

    return (
        <>
            <div onClick={() => setRemoveModal(!removeModal)} className="w-[1.3rem] h-[1.3rem] rounded-[.2rem] bg-[#00000070] absolute right-[.5rem] top-[.5rem] flex justify-center items-center cursor-pointer hover:brightness-[80%]">
                <svg width="1rem" height="1rem" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.5 4.38889H13.5M6 7.27778V11.6111M9 7.27778V11.6111M2.25 4.38889L3 13.0556C3 13.4386 3.15804 13.806 3.43934 14.0769C3.72064 14.3478 4.10218 14.5 4.5 14.5H10.5C10.8978 14.5 11.2794 14.3478 11.5607 14.0769C11.842 13.806 12 13.4386 12 13.0556L12.75 4.38889M5.25 4.38889V2.22222C5.25 2.03068 5.32902 1.84698 5.46967 1.71153C5.61032 1.57609 5.80109 1.5 6 1.5H9C9.19891 1.5 9.38968 1.57609 9.53033 1.71153C9.67098 1.84698 9.75 2.03068 9.75 2.22222V4.38889" stroke="white" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
            
            {removeModal && divref.current && (
                createPortal(
                    <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                        <div className="w-[37.3rem] h-fit p-[1rem_0_1rem_0] bg-[#2b2b2b] flex items-center justify-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b3b3b`}}>
                            <div>
                                <div className="w-[31.25rem] flex flex-col items-center justify-center gap-[1rem] text-center">
                                    <p className="text-[1.25rem] leading-[1.6rem]">Are you sure you want to remove
                                    </p>
                                    <span className="fon-inter_bold text-[1.5rem] leading-[1.6rem]">"{movie_title}"</span>
                                    <p className="text-[1.25rem] leading-[1.6rem]">from this watchlist?</p>
                                    <div className="flex gap-[0.5rem] right-0">
                                        <div onClick={() => setRemoveModal(!removeModal)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `1px solid #d9d9d9`}}>
                                            Cancel
                                        </div>
                                        <div onClick={handleRemoveMovie} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
                                            Confirm
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>, divref.current
                )
            )}
        </>
    )
}