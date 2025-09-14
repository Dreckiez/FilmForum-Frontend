"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserRateReview } from "@/hooks/useUserRateReview";
import { useUser } from "@/context/UserContext";
import { useNotification } from "@/context/NotificationContext";

interface ReviewButtonProps {
    movieTitle: string;
    movieID: number;
    reviewRefetch?: () => void;
    movieRefetch?: () => void;
}

interface ReviewForm {
    rating_value: number;
    title: string;
    content: string;
}

type ReviewKey = keyof ReviewForm

export default function ReviewButton({ movieTitle, movieID, reviewRefetch, movieRefetch}: ReviewButtonProps){
    const router = useRouter();
    const [ReviewModal, setReviewModal] = useState(false);
    const { isLoggedIn } = useUser();

    const { updateNotification, addNotification } = useNotification();


    const {data: ratingdata, isError: RatingError, mutate: mutateRating} = useUserRateReview(movieID, "rating");
    const {data: reviewdata, isError, mutate: mutateReview} = useUserRateReview(movieID, "review");

    const [hoverRating, setHoverRating] = useState(0);
    const [reviewForm, setReviewForm] = useState<ReviewForm>({
        rating_value: 0,
        title: '',
        content: '',
    });
    const [hasReviewed, setHasReviewed] = useState(reviewdata ? true : false);

    useEffect(() => {
        const newRating = reviewdata?.rating_value 
                        ?? ratingdata?.value 
                        ?? 0;

        setReviewForm({
            rating_value: newRating,
            title:   reviewdata?.title   ?? '',
            content: reviewdata?.content ?? '',
        });

        setHasReviewed(!!reviewdata);
    }, [reviewdata?.rating_value, ratingdata?.value, reviewdata]);


    const handleInputChange = (field: ReviewKey, value: string | number) => {
        setReviewForm((prev) => ({...prev, [field]: value}))
    }

    const handleMouseEnter = (value: number) => {
        setHoverRating(value);
    };

    const handleMouseLeave = () => {
        setHoverRating(0);
    };

    const renderStars = () => {
        const stars = [];
        const displayRating = hoverRating || reviewForm.rating_value;
        
        for (let i = 1; i <= 10; i++) {
            stars.push(
                <svg key={i} onClick={() => handleInputChange('rating_value', i)}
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

    async function handleReviewSubmit() {
        const noti = addNotification("Reviewing", "loading");

        const res = hasReviewed ? 
        await fetch('/api/review/update', {
            method: 'PATCH',
            credentials: 'include',
            body: JSON.stringify({reviewID: reviewdata.id , ...reviewForm}),
        })
        : 
        await fetch('/api/review/add', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({movieID, ...reviewForm}),
        })

        const data = await res.json();

        if (data.success) {
            if (hasReviewed) {
                // alert('Update Review Successful');
                updateNotification(noti, {message: "Update Review Successful", type: "success"});
                await mutateReview();
            }
            else {
                // alert('Review Successful');
                updateNotification(noti, {message: "Review Successful", type: "success"});
                setHasReviewed(true);
                await mutateReview();
            }

            if (reviewRefetch) {
                reviewRefetch();
            }

            if (movieRefetch) {
                movieRefetch();
            }

            setTimeout(() => {
                setReviewModal(false);
                router.refresh();
            }, 500);
        }
        else {
            // alert(data.message || 'Review Action failed');
            updateNotification(noti, {message: `${data.message.detail}`, type: "error"});
        }
    }

    async function handleDeleteReview() {
        const res = await fetch('/api/review/delete', {
            method: 'DELETE',
            credentials: 'include',
            body: JSON.stringify({reviewID: reviewdata.id}),
        })

        const res_data = await res.json();

        if (res_data.success) {
            alert('Delete Rating Successful');
            setReviewForm({
                rating_value: 0,
                title: '',
                content: '',
            });
            setHasReviewed(false);
            await Promise.all([mutateReview(), mutateRating()]);

            setTimeout(() => {
                setReviewModal(false);
                router.refresh();
            }, 500);
        }
        else {
            alert(res_data.message || 'Rating failed');
        }
    }

    
    return (
        <>
            <button onClick={() => {
                if (isLoggedIn)
                    setReviewModal(true);
                else
                    redirectLogin();      
            }} className="cursor-pointer hover:brightness-[80%] ml-[65rem] text-[#00B7FF] flex items-center">
                <svg width="1rem" height="1rem" viewBox="0 0 19 20" fill="none" className="mt-[0.1rem]">
                    <path d="M10.5 19H8.5L8.49977 11H0.5V9H8.49977L8.5 1H10.5L10.4998 9L18.4998 8.99998V11L10.4998 11L10.5 19Z" 
                    fill="#00B7FF" stroke="#00B7FF" strokeWidth="0.5" strokeLinejoin="round" className="scale-[0.9]"/>
                </svg>
                Review
            </button>

            {ReviewModal && (
                <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                    <div className="w-[59rem] h-[40rem] rounded-[.6rem] shadow-[0_0_0.8rem_rgba(0,0,0,0.5)] p-[2rem] relative flex flex-col items-center justify-center gap-[1.35rem]" style={{background: `radial-gradient(circle at center, #A2A2A226, #00000026), #2b2b2b`, border: `2px solid #3b3b3b`}}>
                        <div className="font-inter_bold text-[30px] m-[-0.65rem_0]">Review: {movieTitle}</div>

                        <div className="flex gap-[0.6rem]" onMouseLeave={handleMouseLeave}>
                            {renderStars()}
                        </div>

                        <input value={reviewForm.title || ''} onChange={(e) => handleInputChange('title', e.target.value)} className="w-[54.9375rem] h-[3.875rem] rounded-[0.6rem_0.6rem_0_0] pl-[0.75rem] text-white flex placeholder:text-[#4d4d4d]" style={{border: `2px solid #a2a2a2`}} placeholder="Title"></input>

                        <textarea value={reviewForm.content || ''} onChange={(e) => handleInputChange('content', e.target.value)} className="w-[54.9375rem] h-[21.56rem] rounded-[0_0_0.6rem_0.6rem] p-[0.75rem_0_0_0.75rem] text-white flex items-start placeholder:text-[#4d4d4d]" style={{border: `2px solid #a2a2a2`}} placeholder="Review's content"></textarea>

                        <div className="flex gap-[1.2rem] ml-auto">
                            <button onClick={() => {
                                if (reviewForm.rating_value! > 0 && reviewForm.title.trim() !== '' && reviewForm.content.trim() !== '')
                                    handleReviewSubmit()
                            }}  className="w-[8.625rem] h-[2.5rem] bg-[#44a2e1] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem] cursor-pointer hover:brightness-[80%]">
                                SUBMIT
                            </button>

                            <button onClick={() => {
                                setReviewModal(false);
                                if (!hasReviewed)
                                    setReviewForm({
                                        rating_value: reviewdata?.rating_value ?? ratingdata?.value ?? 0,
                                        title: '',
                                        content: '',
                                    })
                                else
                                    handleInputChange('rating_value', reviewdata?.rating_value ?? ratingdata?.value ?? 0)
                            }} className="cursor-pointer hover:brightness-[80%] w-[6.5rem] h-[2.5rem] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem]" style={{border: `1px solid #a2a2a2`}}>
                                CANCEL
                            </button>
                        </div>
                    </div> 
                </div>

            )}
        </>
    )
}