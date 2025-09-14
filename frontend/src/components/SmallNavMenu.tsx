"use client"

import Link from "next/link";
import { useState, useEffect, useRef } from "react";



export default function SmallNavigationMenu({isLoggedIn}: {isLoggedIn: boolean}){

    const [open, setOpen] = useState(false);
    const [openMenu, setOpenMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e:MouseEvent | TouchEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node))
                setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        document.addEventListener('touchstart', handler);
        return () => {
            document.removeEventListener('mousedown', handler);
            document.removeEventListener('touchstart', handler);
        }
    }, []);

    return (
        <div ref={menuRef} className="relative flex items-center flex-col group">
            <button onClick={() => setOpen(!open)} className='rounded-[.2rem] cursor-pointer bg-[hsla(0,0%,64%,0.2)] hover:brightness-80'>
                <div className="flex items-center justify-center w-6 h-6">
                    <img src="/svg/Header/Menu_icon.svg" className="h-[1.1rem] w-[1rem] mx-[0.75rem] my-[0.2rem]"/>
                </div>
            </button>
            {open && (
                <div className="group-focus-within:block overflow-hidden absolute top-[1.7rem] left-0 bg-[#404040] rounded-[.3rem] shadow-[0px_0px_10px_hsla(0,0%,0%,0.699)]" >
                    <div>
                        <button type="button" onClick={() => setOpenMenu(!openMenu)} className="block w-full text-left sm:hidden p-[.2rem_.5rem] hover:bg-[#2b2b2b]">
                            Menu
                        </button>

                        {openMenu && (
                            <div className="flex w-[96vw] h-full bg-[#20202055] inset-0 sm:hidden">
                                <div className="w-[33%] h-fit flex items-start gap-[.5rem]">
                                    <div className="flex flex-col gap-[5px]">
                                        <h5 className="text-[1rem] text-[#FF7104] block pl-[.5rem] pr-[.5rem] font-inter font-semibold">Movies</h5>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Most popular movies this month</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Top 250 movies</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Upcoming movies</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Browse movies by genre</Link>
                                    </div>
                                </div>
                                <div className="w-[33%] h-fit flex items-start gap-[.5rem]">
                                    <div className="flex flex-col gap-[10px]">
                                        <h5 className="text-[1rem] text-[#FF7104] block pl-[.5rem] pr-[.5rem] font-inter font-semibold">Blogs</h5>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">People you're following</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Your blogs</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Saved blogs</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Trending blogs</Link>
                                        {/* <div>Browse movies by genre</div> */}
                                    </div>
                                </div>
                                <div className="w-[33%] h-fit flex items-start gap-[.5rem]">
                                    <div className="flex flex-col gap-[10px]">
                                        <h5 className="text-[1rem] text-[#FF7104] block pl-[.5rem] pr-[.5rem] font-inter font-semibold">TV</h5>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Most popular tv-series this month</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Top 250 tv-series</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Upcoming tv-series</Link>
                                        <Link href="" className="text-[.8rem] font-inter_light block p-[.2rem_.5rem]">Tv-series you might like</Link>
                                    </div>
                                </div>
                            </div>   
                        )}
                    </div>
                    <Link href={isLoggedIn ? "/watchlist" : "/login"} className='block p-[.2rem_.5rem] hover:bg-[#2b2b2b]'>
                        Watchlist
                    </Link>
                    <Link href="" className='hover:bg-[#2b2b2b] block p-[.2rem_.5rem]'>Blog</Link>
                </div>
            )}
        </div>
    )
}