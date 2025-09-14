"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useVoteComment } from "@/hooks/useVoteComment";
import { useNotification } from "@/context/NotificationContext";
import { useUser } from "@/context/UserContext";


export default function CommentVoteButton({blogID, commentID} : {blogID: number, commentID: number }){
    
    const router = useRouter();
    const {data: votedata, isError, mutate} = useVoteComment(commentID);
    const [vote, setVote] = useState<number>(votedata?.upvote_status ? 1 : votedata?.downvote_status ? -1 : 0);
    const [hasVoted, setHasVoted] = useState(votedata?.upvote_status ?? votedata?.downvote_status ?? false);

    const { addNotification } = useNotification();

    const {isLoggedIn} = useUser();

    useEffect(() => {
        setVote(votedata?.upvote_status ? 1 : votedata?.downvote_status ? -1 : 0);
        setHasVoted(votedata?.user_vote ? true : false);
    }, [votedata?.upvote_status, votedata?.downvote_status]);

    async function handleVote(type: boolean, value: number) {
        const res = await fetch('/api/blog/comment/vote', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({blogID, commentID, type}),
        })

        const data = await res.json();

        if (data.success) {
            if (hasVoted && value !== vote) {
                // alert('Update Vote Successful');
                addNotification("Update Vote Successful", "success");
                setVote(value);
            }
            else if (hasVoted && value === vote) {
                // alert('Cancel Vote Successful');
                addNotification("Cancel Vote Successful", "success");
                setHasVoted(false);
                setVote(0);
            }
            else {
                // alert('Vote Successful');
                addNotification("Vote Successful", "success");
                setHasVoted(true);
                setVote(value);
            }
            await mutate();
        }
        else {
            // alert(data.message || 'Vote Action failed');
            addNotification(`${data.message.detail}`, "error");
        }
    }
    
    return (
        <>
            <div className="flex gap-[0.5rem] items-center">
                <input type="checkbox" id="up_comment" hidden/>
                <button onClick={() => {
                    if (isLoggedIn)
                        handleVote(true, 1);
                    else
                        router.push('/login');
                }} className="hover:brightness-[0.8] cursor-pointer scale-[0.8]">
                    <svg width="1.5rem" height="1.625rem" viewBox="0 0 24 26" fill={vote === 1 ? "#AAA296" : "none"} xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 1L1 16H8.5V25H16V16H23L12 1Z" stroke="#AAA296" strokeWidth="2" strokeLinejoin="round"/>
                    </svg>
                </button>
                <p>{votedata ? votedata.upvote_count ?? votedata.upvote_count : 0 }</p>

                <input type="checkbox" id="down_comment" hidden/>
                <button onClick={() => {
                    if (isLoggedIn)
                        handleVote(false, -1);
                    else
                        router.push('/login');
                }} className="hover:brightness-[0.8] cursor-pointer scale-[0.8]">
                    <svg width="1.5rem" height="1.625rem" viewBox="0 0 24 26" fill={vote === -1 ? "#AAA296" : "none"} xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 25L1 10H8.5V1H16V10H23L12 25Z" stroke="#AAA296" strokeWidth="2" strokeLinejoin="round"/>
                    </svg>
                </button>
                <p>{votedata ? votedata.downvote_count  ?? votedata.downvote_count : 0}</p>
            </div>
        </>
    );
}