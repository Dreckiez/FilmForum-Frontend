"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { useNotification } from "@/context/NotificationContext";

interface CmtButtonProps {
    commentID: number;
    refetchComments: () => void;
    refetchProfile: () => void;
}

export default function UserCommentButton({ commentID, refetchComments, refetchProfile}: CmtButtonProps){
    const router = useRouter();
    const [CmtModal, setCmtModal] = useState(false);
    const [DelModal, setDelModal] = useState(false);

    const { updateNotification, addNotification } = useNotification();

    const [originalcmt, setOriginalCmt] = useState<string>("");
    const [cmt, setCmt] = useState<string>("");

    const fetchComment = async () => {
        try {
            const blog_res = await fetch(`/api/blog/comment/getbyID?commentID=${commentID}`, {cache: "no-store",
                method: "GET",
                headers: {'Content-Type': 'application/json'}});
                
            if (!blog_res.ok){
                // setBlogError(true);
            }
            else {
                const cmt_data = await blog_res.json();
                setCmt(cmt_data.message.content);
                setOriginalCmt(cmt_data.message.content);
            }
            
        } catch (error) {
            // setBlogError(true);
        }
    };

    useEffect(() => {
        if (CmtModal)
            fetchComment();
    }, [CmtModal]);

    async function handleCmtSubmit() {
        const noti = addNotification("Updating Comment", "loading");

        const res = await fetch('/api/blog/comment/update', {
            method: 'PATCH',
            credentials: 'include',
            body: JSON.stringify({commentID , content: cmt}),
        })

        if (res.ok) {
            updateNotification(noti, {message: "Update Comment Successful", type: "success"});
            refetchComments();
            refetchProfile();

            setTimeout(() => {
                setCmtModal(false);
            }, 500);
        }
        else {
            // alert(data.message || 'Review Action failed');
            updateNotification(noti, {message: `Update Comment Unsuccessful`, type: "error"});
        }
    }

    async function handleDeleteCmt() {
        const noti = addNotification("Deleting", "loading");

        const res = await fetch('/api/blog/comment/delete', {
            method: 'DELETE',
            credentials: 'include',
            body: JSON.stringify({commentID}),
        })

        if (res.ok) {
            updateNotification(noti, {message: "Delete Comment Successful", type: "success"});
            refetchComments();
            refetchProfile();

            setTimeout(() => {
                setDelModal(false);
                router.refresh();
            }, 500);
        }
        else {
            updateNotification(noti, {message: `Delete Comment Unsuccessful`, type: "error"});
        }
    }

    
    return (
        <>

            <button onClick={() => setCmtModal(true)} className="w-[1.75rem] h-[1.75rem] rounded-[.3rem] bg-[#00000020] flex justify-center items-center hover:brightness-[80%] cursor-pointer">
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

            {CmtModal && (
                createPortal(
                    <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                        <div className="w-[59rem] mb-[4rem] h-[15rem] p-[1rem_0_1rem_0] bg-[#2b2b2b] flex items-center justify-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b3b3b`}}>
                            <div>
                                <div className="w-[31.25rem] flex flex-col items-center justify-center gap-[1rem] text-center">
                                    <p className="text-[1.25rem] leading-[1.6rem]">Edit Comment</p>

                                    <input value={cmt || ''} onChange={(e) => setCmt(e.target.value)} className="w-[54.9375rem] h-[3.875rem] rounded-[0.6rem] pl-[0.75rem] text-white flex placeholder:text-[#4d4d4d]" style={{border: `2px solid #a2a2a2`}} placeholder="Comment"></input>

                                    <div className="mt-[1.2rem] flex gap-[0.5rem] right-0">
                                        <button onClick={() => {
                                            if (cmt.trim() !== '' && cmt !== originalcmt)
                                                handleCmtSubmit()
                                        }}  className="w-[8.625rem] h-[2.5rem] bg-[#44a2e1] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem] cursor-pointer hover:brightness-[80%]">
                                            SUBMIT
                                        </button>

                                        <button onClick={() => {
                                            setCmtModal(false);
                                            setCmt(originalcmt);
                                        }} className="cursor-pointer hover:brightness-[80%] w-[6.5rem] h-[2.5rem] rounded-[.6rem] flex justify-center items-center font-inter_bold text-[1.1rem]" style={{border: `1px solid #a2a2a2`}}>
                                            CANCEL
                                        </button>
                                    </div>
                                </div>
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
                                    <p className="text-[1.25rem] leading-[1.6rem]">Are you sure you want to delete this comment
                                    </p>
                                    <div className="flex gap-[0.5rem] right-0">
                                        <div onClick={() => setDelModal(false)} className="cursor-pointer hover:brightness-[80%] flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem]" style={{border: `1px solid #d9d9d9`}}>
                                            Cancel
                                        </div>
                                        <div onClick={handleDeleteCmt} className="cursor-pointer hover:brightness-[80%] flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem]">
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