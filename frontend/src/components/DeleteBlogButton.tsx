"use client";

import { useState, RefObject } from "react";
import { useRouter } from "next/navigation";
import { useNotification } from "@/context/NotificationContext";
import { createPortal } from "react-dom";

interface DelBlogProps {
    blogID: number;
    refetchBlog: () => void;
    refetchProfile: () => void;
}

export default function DelBlogButton({ blogID, refetchBlog, refetchProfile }: DelBlogProps){
    const router = useRouter();

    const [blogModal, setBlogModal] = useState(false);

    const { addNotification, updateNotification } = useNotification();

    async function handleDeleteBlog() {
        const noti = addNotification("Deleting", "loading");

        const res = await fetch('/api/blog/delete', {
            method: 'DELETE',
            credentials: 'include',
            body: JSON.stringify({ blogID }),
        })

        const res_data = await res.json();

        if (res_data.success) {
            updateNotification(noti, {message: "Delete Successfully", type: "success"});
            refetchBlog();
            refetchProfile();

            setTimeout(() => {
                setBlogModal(false);
                router.refresh();
            }, 500);
        }
        else {
            updateNotification(noti, {message: "Delete Unsuccessfully", type: "error"});
        }
    }
    
    return (
        <>
            <div className="w-[1.75rem] h-[1.75rem] rounded-[.3rem] bg-[#00000020] flex justify-center items-center hover:brightness-[80%] cursor-pointer">
                <button onClick={() => setBlogModal(true)} className="cursor-pointer hover:brightness-[80%]">
                    <svg width="0.75rem" height="0.75rem" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.5376 1.49463V10.2446C9.5376 10.5571 9.2251 10.8696 8.9126 10.8696H5.7876H2.6626C2.3501 10.8696 2.0376 10.5571 2.0376 10.2446V1.49463" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M0.787598 1.49463H10.7876" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.5376 0.869629H7.0376M4.5376 3.99463V8.36963M7.0376 3.99463V8.36963" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
            </div>
           
            {blogModal && (
                createPortal(
                    <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                        <div className="w-[37.3rem] mb-[4rem] h-fit p-[1rem_0_1rem_0] bg-[#2b2b2b] flex items-center justify-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b3b3b`}}>
                            <div>
                                <div className="w-[31.25rem] flex flex-col items-center justify-center gap-[1rem] text-center">
                                    <p className="text-[1.25rem] leading-[1.6rem]">Are you sure you want to delete this blog
                                    </p>
                                    <div className="flex gap-[0.5rem] right-0">
                                        <div onClick={() => setBlogModal(false)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `1px solid #d9d9d9`}}>
                                            Cancel
                                        </div>
                                        <div onClick={handleDeleteBlog} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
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