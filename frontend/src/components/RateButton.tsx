"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { useUserRateReview } from "@/hooks/useUserRateReview";
import { useNotification } from "@/context/NotificationContext";

interface RateButtonProps {
    movieTitle: string;
    movieID: number;
    reviewRefetch?: () => void;
    movieRefetch?: () => void;
}

export default function RateButton({ movieTitle, movieID, reviewRefetch, movieRefetch}: RateButtonProps){
    const router = useRouter();
    const { isLoggedIn } = useUser();

    const {data: ratingdata, isError, mutate: mutateRating} = useUserRateReview(movieID, "rating");
    const {data: reviewdata, isError: ReviewError, mutate: mutateReview} = useUserRateReview(movieID, "review");

    
    const [rateModal, setRateModal] = useState(false);
    const [rating, setRating] = useState(ratingdata?.value ?? 0);
    const [hoverRating, setHoverRating] = useState(0);
    const [hasRated, setHasRated] = useState(ratingdata ? true : false);

    const { addNotification, updateNotification } = useNotification();

    useEffect(() => {
        if (ratingdata) {
            setRating(ratingdata.value);
            setHasRated(!!ratingdata);
        }
        else if (reviewdata?.rating_value) {
            setRating(reviewdata.rating_value);
            setHasRated(true);
        }
        else {
            setRating(0);
            setHasRated(false);
        }
    }, [ratingdata, reviewdata]);

    const handleRatingClick = (value: number) => {
        setRating(value);
    };

    async function handleSubmitRating(value: number) {
        const noti = addNotification("Rating", "loading");
        const res = hasRated ? 
        await fetch('/api/rating/update', {
            method: 'PATCH',
            credentials: 'include',
            body: JSON.stringify({ ratingID: ratingdata.id, value}),
        })
        : 
        await fetch('/api/rating/add', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({movieID, value}),
        })

        const res_data = await res.json();

        if (res_data.success) {
            if (hasRated) {
                // alert('Update Rating Successful');
                updateNotification(noti, {message: "Update Rating Successfully", type: "success"});
                await Promise.all([mutateRating(), mutateReview()]);
            }
            else {
                // alert('Rate Successful');
                updateNotification(noti, {message: "Rating Successfully", type: "success"});
                setHasRated(true);
                await Promise.all([mutateRating(), mutateReview()]);
            }

            if (movieRefetch){
                movieRefetch();
            }

            setTimeout(() => {
                setRateModal(false);
                router.refresh();
            }, 500);
        }
        else {
            // alert(res_data.message || 'Rating failed');
            updateNotification(noti, {message: `${res_data.message.detail}`, type: "error"});
        }
    }

    async function handleDeleteRating() {
        const noti = addNotification("Deleting", "loading");
        const res = await fetch('/api/rating/delete', {
            method: 'DELETE',
            credentials: 'include',
            body: JSON.stringify({ratingID: ratingdata.id}),
        })

        const res_data = await res.json();

        if (res_data.success) {
            // alert('Delete Rating Successful');
            updateNotification(noti, {message: "Delete Rating Successfully", type: "success"});
            setRating(0);
            setHasRated(false);
            await Promise.all([mutateRating(), mutateReview()]);

            if (reviewRefetch) {
                reviewRefetch();
            }

            if (movieRefetch) {
                movieRefetch();
            }

            setTimeout(() => {
                setRateModal(false);
                router.refresh();
            }, 500);
        }
        else {
            // alert(res_data.message || 'Rating failed');
            updateNotification(noti, {message: "Delete Rating Unsuccessfully", type: "error"});
        }
    }

    const handleMouseEnter = (value: number) => {
        setHoverRating(value);
    };

    const handleMouseLeave = () => {
        setHoverRating(0);
    };

    const renderStars = () => {
        const stars = [];
        const displayRating = hoverRating || rating;
        
        for (let i = 1; i <= 10; i++) {
            stars.push(
                <svg key={i} onClick={() => handleRatingClick(i)}
                    onMouseEnter={() => handleMouseEnter(i)}
                    width="2.875rem" height="2.625rem" viewBox="0 0 46 42" fill={i <= displayRating ? "#D6C72A" : "none"} xmlns="http://www.w3.org/2000/svg">
                    <path d="M29.0938 13.7998C29.3985 14.4037 29.9878 14.8126 30.6602 14.8867L44.084 16.3652L33.6592 25.2217C33.0929 25.7028 32.8404 26.4585 33.0029 27.1836L36.0273 40.6729L23.8877 34.6572C23.3283 34.3802 22.6717 34.3802 22.1123 34.6572L9.97266 40.6729L12.9971 27.1836C13.1596 26.4585 12.9071 25.7028 12.3408 25.2217L1.91602 16.3652L15.3398 14.8867C16.0122 14.8126 16.6015 14.4037 16.9062 13.7998L23 1.7207L29.0938 13.7998Z" 
                    stroke="#D6C72A" strokeWidth="2"/>
                </svg>
            );
        }
        return stars;
    };

    function redirectLogin(){
        router.push('/login')
    }

    return (
        <>
            <button onClick={() => {
                if (isLoggedIn)
                    setRateModal(true);
                else
                    redirectLogin();
            }} className="cursor-pointer flex mr-[.4rem]">
                <svg width="1.3rem" height="1.3rem" viewBox="0 0 20.8 20.8" fill={hasRated ? "#FEEC30" : "none"} xmlns="http://www.w3.org/2000/svg" className="mt-[0.1rem]">
                    <path d="M8.30371 1.46338C8.97555 0.11579 10.8984 0.115859 11.5703 1.46338L12.0801 2.48682L13.2275 1.81201C14.6019 1.00351 16.2802 2.22289 15.9355 3.77979L15.5713 5.42334L17.2793 5.61377C18.8641 5.7904 19.4767 7.77238 18.2676 8.81201L17.3379 9.60986L18.2783 10.4185C19.4441 11.4204 18.925 13.327 17.4121 13.5991L15.7988 13.8892L16.1631 15.5308C16.4956 17.0316 14.9375 18.2463 13.5635 17.5571L12.1543 16.8501L11.6074 17.9458C10.9207 19.321 8.9451 19.2838 8.31152 17.8833L7.82129 16.7993L6.31152 17.5571C4.93747 18.2463 3.37848 17.0316 3.71094 15.5308L4.0791 13.8657L2.60059 13.7661C1.00957 13.6588 0.311971 11.7052 1.47461 10.6138L2.54004 9.61377L1.60742 8.81201C0.398537 7.77237 1.01104 5.79047 2.5957 5.61377L3.84766 5.47412L3.55566 3.87061C3.2855 2.38916 4.8243 1.23573 6.16992 1.91162L7.69727 2.6792L8.30371 1.46338Z" 
                    stroke="#FEEC30"/>
                </svg>
                <div className="text-[#FEEC30] ml-[0.1rem]">Rate</div>
            </button>
           
            {rateModal && (
                <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">

                    <div className="w-[59.19rem] h-fit bg-[#2b2b2b] rounded-[.75rem] shadow-[0_0_0.8rem_rgba(0,0,0,0.5)] p-[2rem_0] relative flex flex-col items-center justify-center gap-[1.35rem]" style={{border: `2px solid #3b3b3b`}}>
                        <svg onClick={() => {
                                setRateModal(false);
                                if (!hasRated)
                                    setRating(0);
                                else
                                    setRating(ratingdata.value);
                            }} width="1.1rem" height="1rem" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer hover:brightness-[80%] absolute top-[0.75rem] right-[0.5rem]">
                            <path d="M2 1.5L16 15.5M16 1.5L2 15.5" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                        </svg>

                        <div className="font-inter_bold text-[30px] m-[-0.65rem_0]">Rate: {movieTitle}</div>
                        <div className="flex gap-[0.6rem]" onMouseLeave={handleMouseLeave}>
                            {renderStars()}
                        </div>

                        <div className="flex gap-[1.2rem]">
                            <button onClick={() => {
                                if (rating > 0)
                                    handleSubmitRating(rating)
                            }} className="w-[8.625rem] h-[2.5rem] bg-[#44a2e1] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem] cursor-pointer hover:brightness-[80%]">
                                SUBMIT
                            </button>
                            {hasRated && (
                                <button onClick={handleDeleteRating} className="cursor-pointer hover:brightness-[80%] w-[9.5rem] h-[2.5rem] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem]" style={{border: `1px solid #a2a2a2`}}>
                                    Remove rating
                                </button>
                            )}
                        </div>
                    </div> 
                </div>
            )}

        </>
    )
}