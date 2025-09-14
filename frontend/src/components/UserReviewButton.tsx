"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { useNotification } from "@/context/NotificationContext";

interface ReviewButtonProps {
    userID: number;
    movieTitle: string;
    movieID: number;
    refetchReviews: () => void;
    refetchProfile: () => void;
}

interface ReviewForm {
    rating_value: number;
    title: string;
    content: string;
}

type ReviewKey = keyof ReviewForm

export default function UserReviewButton({ userID, movieTitle, movieID, refetchReviews, refetchProfile}: ReviewButtonProps){
    const router = useRouter();
    const [ReviewModal, setReviewModal] = useState(false);
    const [DelModal, setDelModal] = useState(false);

    const { updateNotification, addNotification } = useNotification();

    const [hoverRating, setHoverRating] = useState(0);
    const [originalreview, setOriginalReview] = useState<ReviewForm>({
        rating_value: 0,
        title: '',
        content: '',
    });
    const [reviewForm, setReviewForm] = useState<ReviewForm>({
        rating_value: 0,
        title: '',
        content: '',
    });
    const [reviewID, setReviewID] = useState(0);

    const fetchReview = async () => {
        try {
            const blog_res = await fetch(`/api/review/search?userID=${userID}&movieID=${movieID}`, {cache: "no-store",
                method: "GET",
                headers: {'Content-Type': 'application/json'}});
                
            if (!blog_res.ok){
                // setBlogError(true);
            }
            else {
                const review_data = await blog_res.json();
                setReviewForm({
                    rating_value: review_data.message.results[0].rating_value,
                    title: review_data.message.results[0].title,
                    content: review_data.message.results[0].content,
                });
                setOriginalReview({
                    rating_value: review_data.message.results[0].rating_value,
                    title: review_data.message.results[0].title,
                    content: review_data.message.results[0].content,
                });
                setReviewID(review_data.message.results[0].id);
            }
            
        } catch (error) {
            // setBlogError(true);
        }
    };

    useEffect(() => {
        if (ReviewModal)
            fetchReview();
    }, [ReviewModal]);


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

    async function handleReviewSubmit() {
        const noti = addNotification("Updating Review", "loading");

        const res = await fetch('/api/review/update', {
            method: 'PATCH',
            credentials: 'include',
            body: JSON.stringify({reviewID: reviewID , ...reviewForm}),
        })

        const data = await res.json();

        if (data.success) {
            updateNotification(noti, {message: "Update Review Successful", type: "success"});
            refetchReviews();
            refetchProfile();

            setTimeout(() => {
                setReviewModal(false);
            }, 500);
        }
        else {
            // alert(data.message || 'Review Action failed');
            updateNotification(noti, {message: `${data.message.detail}`, type: "error"});
        }
    }

    async function handleDeleteReview() {
        const noti = addNotification("Deleting", "loading");
        const res = await fetch('/api/review/delete', {
            method: 'DELETE',
            credentials: 'include',
            body: JSON.stringify({reviewID: reviewID}),
        })

        const res_data = await res.json();

        if (res_data.success) {
            updateNotification(noti, {message: "Delete Review Successful", type: "success"});
            refetchReviews();
            refetchProfile();

            setTimeout(() => {
                setDelModal(false);
                router.refresh();
            }, 500);
        }
        else {
            updateNotification(noti, {message: `Delete Review Unsuccessful`, type: "error"});
        }
    }

    
    return (
        <>
            <button onClick={() => setReviewModal(true)} className="w-[1.75rem] h-[1.75rem] rounded-[.3rem] bg-[#00000020] flex justify-center items-center hover:brightness-[80%] cursor-pointer">
                <svg width="0.56rem" height="0.75rem" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.11786 3.75227L8.8685 2.39857C8.94124 2.2711 8.96058 2.12002 8.9223 1.97834C8.88402 1.83666 8.79123 1.71588 8.6642 1.64238L6.3948 0.356532C6.26733 0.283793 6.11625 0.26445 5.97457 0.302729C5.83289 0.341009 5.71211 0.433798 5.63861 0.560833L4.86855 1.88525L8.11786 3.75227ZM0.565965 9.38915L1.25421 11.9366L3.80165 11.2483L7.70007 4.46361L4.46439 2.60442L0.565965 9.38915Z" fill="white"/>
                </svg>
            </button>

            <button onClick={() => setDelModal(true)} className="w-[1.75rem] h-[1.75rem] rounded-[.3rem] bg-[#00000020] flex justify-center items-center hover:brightness-[80%] cursor-pointer">
                <svg width="0.75rem" height="0.75rem" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.5376 1.49463V10.2446C9.5376 10.5571 9.2251 10.8696 8.9126 10.8696H5.7876H2.6626C2.3501 10.8696 2.0376 10.5571 2.0376 10.2446V1.49463" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M0.787598 1.49463H10.7876" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M4.5376 0.869629H7.0376M4.5376 3.99463V8.36963M7.0376 3.99463V8.36963" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>

            {ReviewModal && (
                createPortal(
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
                                    setReviewForm(originalreview);
                                }} className="cursor-pointer hover:brightness-[80%] w-[6.5rem] h-[2.5rem] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem]" style={{border: `1px solid #a2a2a2`}}>
                                    CANCEL
                                </button>
                            </div>
                        </div> 
                    </div>, document.body
                )

            )}

            {DelModal && (
                createPortal(
                    <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                        <div className="w-[37.3rem] mb-[4rem] h-fit p-[1rem_0_1rem_0] bg-[#2b2b2b] flex items-center justify-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b3b3b`}}>
                            <div>
                                <div className="w-[31.25rem] flex flex-col items-center justify-center gap-[1rem] text-center">
                                    <p className="text-[1.25rem] leading-[1.6rem]">Are you sure you want to delete this review
                                    </p>
                                    <div className="flex gap-[0.5rem] right-0">
                                        <div onClick={() => setDelModal(false)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `1px solid #d9d9d9`}}>
                                            Cancel
                                        </div>
                                        <div onClick={handleDeleteReview} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
                                            Confirm
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>, document.body
                )
            )}
        </>
    )
}