"use client";

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useUser } from "@/context/UserContext";


export default function AccountMenu(){
    const { user, logout } = useUser();

    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e:MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node))
                setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div ref={menuRef} className="flex w-fit h-fit items-center gap-1 relative ml-[.5rem]">
            <button className="flex gap-1 " type="button" onClick={() => setOpen(!open)}>
                <div className="hover:outline-[.15rem] hover:outline-solid hover:outline-[#ff7104] w-[1.9rem] h-[1.9rem] rounded-[20rem] overflow-hidden cursor-pointer">
                    {user?.avatar ? (
                        <img className="w-full h-full object-cover object-center" src={user.avatar} alt="Profile" />
                    ) : (
                        <img className="w-full h-full object-cover object-center" src="/images/default_person.webp" alt="Profile" />
                    )}
                </div>
            </button>
            {open && (
                <div className="flex flex-col gap-[.5rem] bg-[#5b5b5b] p-[0.5rem_1rem] rounded-[.3rem] absolute top-[2rem] right-0 overflow-hidden">
                    <Link href={`/profile/${user?.id}`}>
                        <p className="whitespace-nowrap cursor-pointer hover:brightness-[60%]">My Profile</p>
                    </Link>
                    <Link href={`/changepassword`}>
                        <p className="whitespace-nowrap cursor-pointer hover:brightness-[60%]">Change Password</p>
                    </Link>
                    {(user?.role === "moderator" || user?.role === "admin") && (
                        <Link href={`/admin`}>
                            <p className="whitespace-nowrap cursor-pointer hover:brightness-[60%]">{user.role === "moderator" ? "Moderator" : "Admin"} Dashboard</p>
                        </Link>
                    )}
                    <div className="w-2/1 h-[0.05rem] bg-[#ffffff] -translate-x-[1rem]"></div>
                    <p className="whitespace-nowrap hover:brightness-[60%]">
                        <button type="button" onClick={logout} className="cursor-pointer">
                            Logout
                        </button>
                    </p>
                </div>
            )}
        </div>
    )
}