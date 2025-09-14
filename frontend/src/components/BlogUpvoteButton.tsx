"use client";

import { useRouter } from "next/navigation";
import { useVoteBlog } from "@/hooks/useVoteBlog";
import { useUser } from "@/context/UserContext";
import { useNotification } from "@/context/NotificationContext";
import { useEffect, useState } from "react";

export default function BlogUpvoteButton({blogID, refetchBlog} : {blogID: number, refetchBlog: () => void}){
    const { isLoggedIn } = useUser();
    const { addNotification } = useNotification();
    const router = useRouter();
    const {data: votedata, isError, mutate} = useVoteBlog(blogID);
    const [hasVoted, setHasVoted] = useState(votedata?.upvote_status)

    useEffect(() => {
        setHasVoted(votedata?.upvote_status)
    }, [votedata?.upvote_status]);

    async function handleUpVote() {
        const res = await fetch('/api/blog/vote', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({blogID, value: 1}),
        })

        const data = await res.json();

        if (data.success) {
            if (hasVoted) {
                addNotification("Cancel Vote Successfully", "success");
                setHasVoted(false);
            }
            else {
                addNotification("Upvote Successfully", "success");
                setHasVoted(true);
            }
            await mutate();
            refetchBlog();
        }
        else {
            if (hasVoted)
                addNotification("Cancel Vote Unsuccessfully", "error");
            else
                addNotification("Upvote Unsuccessfully", "error");
        }
    }
    
    return (
        <>
            <button onClick={() => {
                if (isLoggedIn){
                    handleUpVote();
                }
                else {
                    router.push("/login");
                }
            }} className="hover:brightness-[0.8] cursor-pointer">
                <svg width="1.5rem" height="1.625rem" viewBox="0 0 24 26" fill={votedata?.upvote_status ? "#AAA296" : "none"} xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 1L1 16H8.5V25H16V16H23L12 1Z" stroke="#AAA296" strokeWidth="2" strokeLinejoin="round"/>
                </svg>
            </button>
        </>
    );
}