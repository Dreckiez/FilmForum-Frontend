"use client";

import { act, useState } from "react";
import { createPortal } from "react-dom";
import { useNotification } from "@/context/NotificationContext";


export default function InspectBar({reviewID, refetchReview}: {reviewID: string | number, refetchReview: () => void}){
    const [inspect, setInspect] = useState(false);
    const [reason, setReason] = useState<string>("");

    const { addNotification } = useNotification();

    async function handlePending(action: string) {
        const res = await fetch(`/api/admin/review/decide`, {
            method: "POST",
            body: JSON.stringify({reviewID, "action": action, "reason": reason}),
            credentials: "include",
            headers: { "Content-Type": "application/json" },
        });

        if (res.ok) {
            refetchReview();
            addNotification("Decide Review Successfully", "success");
        }
        else {
            addNotification("Decide Review Unsuccessfully", "error");
        }
    }

    return (
        <>
            <button onClick={() => setInspect(!inspect)} className="p-[.45rem] bg-[#ffffff30] rounded-[.3rem] m-[0_0.25rem] inline-flex hover:brightness-[75%] hover:cursor-pointer">
                <p className="text-[14px]">Inspect</p>
            </button>

            {inspect && (
                createPortal(
                    <div className="fixed bottom-0 w-screen h-[3rem] bg-[#302a22] flex justify-center items-center gap-[1rem]">
                        <button onClick={() => handlePending("approve")} className="flex w-[6.25rem] h-[1.875rem] bg-[#43a2e1] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-[.75]">
                            Approve
                        </button>
                        <button onClick={() => handlePending("reject")} className="flex w-[4.375rem] h-[1.875rem] items-center justify-center rounded-[.4rem] hover:cursor-pointer hover:brightness-[.75]" style={{border: `1px solid #d9d9d9`}}>
                            Remove
                        </button>
                        <input onChange={(e) => setReason(e.target.value)} placeholder="Removed due to..." className="focus:outline-none mr-[-13rem]"/>
                    </div>, document.body
                )
            )}
        </>
    )
}