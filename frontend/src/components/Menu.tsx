"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation";

export default function AccountMenu(){
    const router = useRouter();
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
        <div ref={menuRef} className="w-fit h-fit">
            <button type="button" onClick={() => setOpen(!open)} className="mt-[.5rem] cursor-pointer max-sm:hidden hover:brightness-80">
                <img src="/svg/Header/Menu.svg" className="h-[.9rem]"/> 
            </button>
            
            {open && (
                <>
                    <div className="max-sm:hidden w-screen h-[300px] flex flex-row justify-center align-items-center gap-[5rem] absolute inset-0 rounded-[0_0_1.56rem_1.56rem] p-[4.2rem_0] z-[-1] shadow-[0_1rem_1.5rem_rgba(0,0,0,0.25)]" style={{background: "linear-gradient(to top, #181818, #202020)"}}>
                        <div className="w-[350px] h-fit flex items-start gap-[.5rem]">
                            <img src="/svg/Header/Menu_movie.svg" className="float-left"/>
                            <div className="flex flex-col gap-[10px]">
                                <h5 className="text-white text-[25px]">Movies</h5>
                                <Link href="/movies/leaderboard" className="text-[18px] font-inter_light">Movie Leaderboard</Link>
                                {/* <Link href="" className="text-[18px] font-inter_light">Most popular movies this month</Link>
                                <Link href="" className="text-[18px] font-inter_light">Top 250 movies</Link>
                                <Link href="" className="text-[18px] font-inter_light">Upcoming movies</Link>
                                <Link href="" className="text-[18px] font-inter_light">Browse movies by genre</Link> */}
                            </div>
                        </div>
                        <div className="w-[350px] h-fit flex items-start gap-[.5rem]">
                            <img src="/svg/Header/Menu_blog.svg"/>
                            <div className="flex flex-col gap-[10px]">
                                <h5 className="text-white text-[25px]">Blogs</h5>
                                <Link href="/blogs/leaderboard" className="text-[18px] font-inter_light">Blog Leaderboard</Link>

                                {/* <Link href="" className="text-[18px] font-inter_light">People you're following</Link>
                                <Link href="" className="text-[18px] font-inter_light">Your blogs</Link>
                                <Link href="" className="text-[18px] font-inter_light">Saved blogs</Link>
                                <Link href="" className="text-[18px] font-inter_light">Trending blogs</Link> */}
                                {/* <div>Browse movies by genre</div> */}
                            </div>
                        </div>
                        <div className="w-[350px] h-fit flex items-start gap-[.5rem]">
                            <img src="/svg/Header/Menu_tv.svg"/>
                            <div className="flex flex-col gap-[10px]">
                                <h5 className="text-white text-[25px]">TV</h5>
                                {/* <Link href="" className="text-[18px] font-inter_light">Most popular tv-series this month</Link>
                                <Link href="" className="text-[18px] font-inter_light">Top 250 tv-series</Link>
                                <Link href="" className="text-[18px] font-inter_light">Upcoming tv-series</Link>
                                <Link href="" className="text-[18px] font-inter_light">Tv-series you might like</Link> */}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}