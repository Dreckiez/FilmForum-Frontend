"use client";

import { useState } from "react";
import { useNotification } from "@/context/NotificationContext";

interface SetStatusProp {
    userID: number | string;
    currentStatus: boolean;
    username: string;
    refetchUsers: () => void;
}

export default function SetStatusUserButton({userID, username, currentStatus, refetchUsers}: SetStatusProp) {
    const [modal, setModal] = useState(false);
    const { addNotification } = useNotification();

    async function HandleSetStatus(status: boolean) {
        const res = await fetch(`/api/admin/users/${userID}`, {
            method: 'PATCH',
            credentials: 'include',
            body: JSON.stringify({"is_active": status})
        })

        const res_data = await res.json();

        if (res_data.success) {
            refetchUsers();
            addNotification("Update User Status Successfully", "success");

            setTimeout(() => {
                setModal(false);
            }, 500);
        }
        else {
            addNotification("Update User Status Unsuccessfully", "error");
        }
    }

    return (
        <>
            <button onClick={() => setModal(true)} className="min-w-[5rem] h-[1.9rem] p-[.45rem] bg-[#ffffff30] rounded-[.3rem] m-[0_0.25rem] inline-flex top-[1rem] justify-center items-center hover:brightness-[75%] hover:cursor-pointer">
                {currentStatus ? "Ban" : "Reactive"}
            </button>

            {modal && (
                <div className="fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                    <div className="relative flex flex-col gap-[0.5rem] justify-center items-center w-[40rem] h-fit py-[1rem] bg-[#4b4b4b] rounded-[1rem] border border-[#909090] border-[0.2rem]">
                        <p className="font-inter_bold text-[25px]">Are you sure you want to {currentStatus ? "ban" : "reactive"} '{username}'</p>
                        <div className="flex gap-[0.5rem]">
                            <button onClick={() => HandleSetStatus(!currentStatus)} className="flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-[75%]">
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