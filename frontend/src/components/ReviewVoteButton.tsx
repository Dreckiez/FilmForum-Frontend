"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useVoteReview } from "@/hooks/useVoteReview";


export default function ReviewVoteButton({reviewID, isLoggedIn} : {reviewID: number, isLoggedIn: boolean}){
    
    const router = useRouter();
    const {data: votedata, isError, mutate} = useVoteReview(reviewID);
    const [vote, setVote] = useState<number>(votedata?.user_vote ?? 0);
    const [hasVoted, setHasVoted] = useState(votedata?.user_vote ? true : false);

    useEffect(() => {
        setVote(votedata?.user_vote ?? 0);
        setHasVoted(votedata?.user_vote ? true : false);
    }, [votedata?.user_vote]);

    async function handleVote(value: number) {
        const res = await fetch('/api/review/vote', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({reviewID, value}),
        })

        const data = await res.json();

        if (data.success) {
            if (hasVoted && vote !== value) {
                alert('Update Vote Successful');
                setVote(value);
            }
            else if (hasVoted && vote === value) {
                alert('Cancel Vote Successful');
                setHasVoted(false);
                setVote(0);
            }
            else {
                alert('Vote Successful');
                setHasVoted(true);
                setVote(value);
            }
            await mutate();
        }
        else {
            alert(data.message || 'Vote Action failed');
        }
    }
    
    return (
        <>
            <div className="flex flex-row-reverse">
                <div className="flex">
                    <button onClick={() => {
                        if (isLoggedIn)
                            handleVote(-1);
                        else
                            router.push('/login');
                    }}>
                        <svg width="0.875rem" height="0.75rem" viewBox="0 0 14 11" fill={vote === -1 ? "#6b6b6b" : "none"} xmlns="http://www.w3.org/2000/svg" className="down rotate-180 scale-[1.2]">
                            <path d="M7.12927 0.714355C6.49997 0.714355 1.375 7.38939 1.375 7.99621C1.375 8.60303 3.26289 10.4235 3.89218 10.4235C4.52148 10.4235 6.49997 6.10832 7.12927 6.10832C7.75856 6.10832 9.91615 10.4235 10.5454 10.4235C11.1747 10.4235 13.0626 8.60303 13.0626 7.99621C13.0626 7.38939 7.75856 0.714355 7.12927 0.714355Z" 
                            stroke="#6b6b6b" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                    <span>{votedata ? votedata.downvote_count  ?? votedata.downvote_count : 0}</span>
                </div>
                <div className="flex mr-[1rem]">
                    <button onClick={() => {
                        if (isLoggedIn)
                            handleVote(1);
                        else
                            router.push('/login');
                    }}>
                        <svg width="0.875rem" height="0.75rem" viewBox="0 0 14 11" fill={vote === 1 ? "#6b6b6b" : "none"} xmlns="http://www.w3.org/2000/svg" className="up scale-[1.2]">
                            <path d="M7.12927 0.714355C6.49997 0.714355 1.375 7.38939 1.375 7.99621C1.375 8.60303 3.26289 10.4235 3.89218 10.4235C4.52148 10.4235 6.49997 6.10832 7.12927 6.10832C7.75856 6.10832 9.91615 10.4235 10.5454 10.4235C11.1747 10.4235 13.0626 8.60303 13.0626 7.99621C13.0626 7.38939 7.75856 0.714355 7.12927 0.714355Z" 
                            stroke="#6b6b6b" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                    <span>{votedata ? votedata.upvote_count ?? votedata.upvote_count : 0 }</span>
                </div>
            </div>
        </>
    );
}