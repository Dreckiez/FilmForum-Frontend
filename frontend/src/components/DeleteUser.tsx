"use client";

import { useState } from "react";
import { useNotification } from "@/context/NotificationContext";

interface DeleteUserProp {
    username: string;
    userID: number | string
}

export default function DeleteUser({username, userID}: DeleteUserProp) {
    const [modal, setModal] = useState(false);
    const { addNotification } = useNotification();

    async function HandleDeleteUser(userID: number | string) {
        const res = await fetch(`/api/admin/users/${userID}`, {
            method: 'DELETE',
            credentials: 'include',
        })

        const res_data = await res.json();

        if (res_data.success) {
            addNotification("Delete User Successfully", "success");

            setTimeout(() => {
                setModal(false);
            }, 500);
        }
        else {
            addNotification("Delete User Unsuccessfully", "error");
        }
    }

    return (
        <>
            <button onClick={() => setModal(true)} className="p-[.45rem] bg-[#ffffff30] rounded-[.3rem] m-[0_0.25rem] inline-flex h-[1.9rem] hover:brightness-[75%] hover:cursor-pointer">
                <svg width="1.15rem" height="1.15rem" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.603 2.30298V15.5847C14.603 16.059 14.1287 16.5333 13.6544 16.5333H8.9109H4.16744C3.6931 16.5333 3.21875 16.059 3.21875 15.5847V2.30298" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M1.32129 2.30298H16.5003" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7.01367 1.35425H10.8084M7.01367 6.0977V12.7385M10.8084 6.0977V12.7385" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>

            {modal && (
                <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                    <div className="relative flex flex-col gap-[0.5rem] justify-center items-center w-[40rem] h-fit py-[1rem] bg-[#4b4b4b] rounded-[1rem] border border-[#909090] border-[0.2rem]">
                        <p className="font-inter_bold text-[25px]">Are you sure you want to delete '{username}'</p>
                        <div className="flex gap-[0.5rem]">
                            <button onClick={() => HandleDeleteUser(userID)} className="flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-[75%]">
                                Confirm
                            </button>
                            <button onClick={() => setModal(false)} className="flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-[75%]">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}