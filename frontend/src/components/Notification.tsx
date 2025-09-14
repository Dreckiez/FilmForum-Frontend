"use client";
import React from "react";
import { useNotification } from "@/context/NotificationContext";

export function NotificationList() {
    const { notifications, removeNotification } = useNotification();

    return (
        <div className="cursor-pointer fixed bottom-4 right-4 flex flex-col gap-2 z-100">
            {notifications.map((noti) => (
                noti.type === "success" ? (
                    <div key={noti.id} onClick={() => removeNotification(noti.id)} className={`transform transition-all duration-500 ${noti.fading ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"} gap-[.2rem] w-[17rem] h-fit p-[0.75rem_0] bg-[#4b4b4b] rounded-[.55rem] flex items-center justify-center shadow-[0_0_1rem_rgba(0,0,0,0.25)] text-center leading-none`} style={{border: `1px solid #5b5b5b`}}>
                        <svg width="1rem" height="1rem" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M7.5 15.5C8.48491 15.5 9.46018 15.306 10.3701 14.9291C11.2801 14.5522 12.1069 13.9997 12.8033 13.3033C13.4997 12.6069 14.0522 11.7801 14.4291 10.8701C14.806 9.96018 15 8.98491 15 8C15 7.01509 14.806 6.03982 14.4291 5.12987C14.0522 4.21993 13.4997 3.39314 12.8033 2.6967C12.1069 2.00026 11.2801 1.44781 10.3701 1.0709C9.46018 0.693993 8.48491 0.5 7.5 0.5C5.51088 0.5 3.60322 1.29018 2.1967 2.6967C0.790176 4.10322 0 6.01088 0 8C0 9.98912 0.790176 11.8968 2.1967 13.3033C3.60322 14.7098 5.51088 15.5 7.5 15.5ZM7.30667 11.0333L11.4733 6.03333L10.1933 4.96667L6.61 9.26583L4.75583 7.41083L3.5775 8.58917L6.0775 11.0892L6.7225 11.7342L7.30667 11.0333Z" 
                            fill="#97E5A0"/>
                        </svg>
                        <p className="text-[#97E5A0] font-inter_bold max-w-[12rem]">
                            {noti.message}
                        </p>
                    </div>
                ) : 
                noti.type === "error" ? (
                    <div key={noti.id} onClick={() => removeNotification(noti.id)} className="gap-[.2rem] w-[17rem] h-fit p-[0.75rem_0] bg-[#4b4b4b] rounded-[.55rem] flex items-center justify-center shadow-[0_0_1rem_rgba(0,0,0,0.25)] text-center leading-none" style={{border: `1px solid #5b5b5b`}}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.9475 0.0525055C3.11248 0.0525055 0 3.16499 0 7C0 10.835 3.11248 13.9475 6.9475 13.9475C10.7825 13.9475 13.895 10.835 13.895 7C13.895 3.16499 10.7825 0.0525055 6.9475 0.0525055ZM8.10542 10.9369H5.78958V9.08425H8.10542V10.9369ZM8.10542 7.69475H5.78958V2.59992H8.10542V7.69475Z" 
                            fill="#E59797"/>
                        </svg>

                        <p className="text-[#E59797] font-inter_bold max-w-[12rem]">
                            {noti.message}
                        </p>
                    </div>
                ) : (
                    <div key={noti.id} onClick={() => removeNotification(noti.id)} className="gap-[.2rem] w-[17rem] h-fit p-[0.75rem_0] bg-[#4b4b4b] rounded-[.55rem] flex items-center justify-center shadow-[0_0_1rem_rgba(0,0,0,0.25)] text-center leading-none" style={{border: `1px solid #5b5b5b`}}>
                        <svg width="1.2rem" height="1.2rem" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" style={{shapeRendering: `auto`, display: `block`}} xmlnsXlink="http://www.w3.org/1999/xlink">
                            <g>
                                <circle strokeDasharray="164.93361431346415 56.97787143782138" r="35" strokeWidth="11" stroke="#c3c3c3" fill="none" cy="50" cx="50">
                                    <animateTransform keyTimes="0;1" values="0 50 50;360 50 50" dur="1s" repeatCount="indefinite" type="rotate" attributeName="transform"></animateTransform>
                                </circle>
                            <g></g>
                            </g>
                        </svg>

                        <p className="text-[#a2a2a2] font-inter_bold max-w-[12rem]">
                            {noti.message}
                        </p>
                    </div>
                )
            ))}
        </div>
    );
};
