"use client";

import { useRouter } from "next/navigation";
import { useVoteBlog } from "@/hooks/useVoteBlog";
import { useUser } from "@/context/UserContext";
import { useNotification } from "@/context/NotificationContext";
import { useEffect, useState } from "react";

export default function BlogSaveButton({blogID, refetchBlog} : {blogID: number, refetchBlog: () => void}){
    const { isLoggedIn } = useUser();
    const { addNotification } = useNotification();
    const router = useRouter();
    const {data: votedata, isError, mutate} = useVoteBlog(blogID);
    const [hasSaved, setHasSaved] = useState(votedata?.saved_status)

    useEffect(() => {
        setHasSaved(votedata?.saved_status)
    }, [votedata?.saved_status]);

    async function handleSave() {
        const res = await fetch('/api/blog/save', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({blogID}),
        })

        const data = await res.json();

        if (data.success) {
            if (hasSaved){
                addNotification("Unsave Successfully", "success");
                setHasSaved(false)
            }
            else {
                addNotification("Save Successfully", "success");
                setHasSaved(true)
            }
            await mutate();
            refetchBlog();
        }
        else {
            if (hasSaved)
                addNotification("Unsave Unsuccessfully", "error");
            else
                addNotification("Save Unsuccessfully", "error");
        }
    }
    
    return (
        <>
            <button onClick={() => {
                if (isLoggedIn){
                    handleSave();
                }
                else {
                    router.push("/login");
                }
            }} className="hover:brightness-[0.8] cursor-pointer">
                <svg width="1rem" height="1.625rem" viewBox="0 0 16 26" fill={votedata?.saved_status ? "#AAA296" : "none"} xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.3333 1H3.66667C3.09203 1 2.54093 1.28095 2.1346 1.78105C1.72827 2.28115 1.5 2.95942 1.5 3.66667V25L8 21L14.5 25V3.66667C14.5 2.95942 14.2717 2.28115 13.8654 1.78105C13.4591 1.28095 12.908 1 12.3333 1Z" stroke="#AAA296" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
        </>
    );
}