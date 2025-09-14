"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import Link from "next/link";
import { divider } from "@uiw/react-md-editor";

type Tag = {
    tag_id: number;
    tag_name: string;
}

type Blog = {
    blog_id: number;
    title: string;
    user: string;
    user_id: number | string;
    user_avt: string;
    brief_desc: string;
    created_at: string;
    upvote_count: number;
    upvote_status: boolean;
    saved_status: boolean;
    comment_count: number;
    thumbnail: string;
};

export default function BlogList(){
    const [trendingfilter, setTrendingFilter] = useState(false);
    const trendingref = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const [blog_error, setBlogError] = useState(false);
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loadingBlog, setLoadingBlog] = useState(true);

    const [topblog, setTopBlog] = useState<Blog[]>([]);
    const [topblog_error, setTopBlogError] = useState(false);
    const [loadingTopBlog, setLoadingTopBlog] = useState(true);

    const [tags, setTags] = useState<Tag[]>([]);
    const [tags_error, setTagsError] = useState(false);
    const [loadingTag, setLoadingTag] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const handler = (e:MouseEvent) => {
            if (trendingref.current && !trendingref.current.contains(e.target as Node))
                setTrendingFilter(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);
    
    const fetchBlogs = async () => {
        try {
            const blog_res = await fetch(`/api/blog/getall?page=${currentPage}`, {cache: "no-store",
                method: "GET",
                headers: {'Content-Type': 'application/json'}});
                
            if (blog_res.status === 404) notFound();

            if (!blog_res.ok) {
                setBlogError(true);
            }
            else {
                const blog_data = await blog_res.json();
                setBlogs(blog_data.message.results);
                setTotalPages(Math.ceil(blog_data.message.count / 10));
            }
            setLoadingBlog(false);
            
        } catch (error) {
            setBlogError(true);
            setLoadingBlog(false);
        }
    };

    const fetchTopBlog = async () => {
        try {
            const blog_res = await fetch(`/api/blog/trending`, {cache: "no-store", method: "GET", credentials: "include"});

            if (!blog_res.ok) {
                setTopBlogError(true);
            }
            else {
                const blog_data = await blog_res.json();
                setTopBlog(blog_data.message);
            }
            setLoadingTopBlog(false);
        } catch (error) {
            setTopBlogError(true);
            setLoadingTopBlog(false);
        }
    }

    const fetchTags = async () => {
        try {
            const blog_res = await fetch(`/api/blog/tag/get`, {cache: "no-store", method: "GET", credentials: "include"});

            if (!blog_res.ok) {
                setTagsError(true);
            }
            else {
                const blog_data = await blog_res.json();
                setTags(blog_data.message.results);
            }
            setLoadingTag(false);
        } catch (error) {
            setTagsError(true);
            setLoadingTag(false);
        }
    }

    useEffect(() => {

        fetchBlogs();
        fetchTopBlog();
        fetchTags();
    }, []);

    useEffect(() => {
        fetchBlogs();
    }, [currentPage]);
    
    return (
        <>
            <div className="w-screen h-fit flex justify-center mt-[5rem]">
                <div className="w-[71rem] h-fit flex flex-col items-center gap-[1rem]">
                    <div className="flex justify-center w-[100vw] h-fit bg-[#333333] relative top-[2.5rem]">
                        <div ref={trendingref} className="flex flex-col items-start w-[71rem] mt-[-2rem]">
                            <div className="relative">
                                <div onClick={() => setTrendingFilter(!trendingfilter)} className="flex flex-row h-[1.1rem] items-center mb-[1rem] left-0 mr-auto hover:brightness-[80%] cursor-pointer">
                                    <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                                    <h5 className="text-[1.25rem]/[1.25rem] whitespace-nowrap float-left font-semibold">Trending this week</h5>
                                    <img src="/svg/Down_arrow.svg" className="w-[1rem] h-[1rem] float-right m-[0.22rem_0_0_0.3rem]"/>
                                </div>
                                {trendingfilter && (
                                        <div className="absolute flex flex-col w-[8rem] h-fit p-[0.5rem_0_0.68rem_0] bg-[#3b3b3b] rounded-[.5rem] font-inter_semi_bold items-center justify-center text-start right-0" style={{border: `2px solid #4b4b4b`}}>
                                            <p className="w-full pl-[.75rem] cursor-pointer hover:text-[#3b3b3b] hover:bg-[#a2a2a2]">Today</p>
                                            <p className="w-full pl-[.75rem] cursor-pointer hover:text-[#3b3b3b] hover:bg-[#a2a2a2]">This week</p>
                                            <p className="w-full pl-[.75rem] cursor-pointer hover:text-[#3b3b3b] hover:bg-[#a2a2a2]">This month</p>
                                            <p className="w-full pl-[.75rem] cursor-pointer hover:text-[#3b3b3b] hover:bg-[#a2a2a2]">This year</p>
                                        </div>
                                )}
                            </div>
                            <div className="w-[120%] h-fit flex p-[1rem_0] ml-[-2rem] flex-wrap gap-y-[1.5rem] gap-x-[2rem]">
                                {loadingTopBlog ? (
                                    Array.from({ length: 4 }, (_, index) => (
                                        <div key={index} className="h-[8rem] animate-pulse bg-[#303030ff] flex gap-[1.5rem] w-[37rem] p-[0.65rem_1rem_0.65rem_0.75rem] rounded-[.5rem] items-center" style={{border: `1px solid #5b5b5b`}}>

                                        </div>
                                    ))
                                ) : (
                                    topblog_error ? (
                                        <div className='w-full h-[10rem] p-[1rem_0] flex flex-col gap-[1rem] justify-center items-center overflow-hidden'>
                                            <div className="flex gap-[0.5rem] items-center">
                                                <p className="text-[72px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Error Loading</p>
                                                <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                    <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                </svg>
                                            </div>
        
                                        </div>
                                    ) : (
                                        topblog.length <= 0 ? (
                                            <div className='w-full h-[10rem] p-[1rem_0] flex flex-col gap-[1rem] justify-center items-center overflow-hidden'>
                                                <div className="flex gap-[0.5rem] items-center">
                                                    <p className="text-[72px] font-inter_bold text-[#a2a2a2] leading-[4rem]">No Trending Blogs</p>
                                                    <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                        <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                    </svg>
                                                </div>
                                                <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like no blog is trending right now</p>
    
                                            </div>
                                        ) : (
                                            topblog.map((topblog) => (
                                                <div key={topblog.blog_id} className="flex gap-[1.5rem] w-[37rem] p-[0.65rem_1rem_0.65rem_0.75rem] rounded-[.5rem] items-center" style={{border: `1px solid #5b5b5b`}}>
                                                    <Link href={`/blogs/blog/${topblog.blog_id}`}>
                                                        <div className="w-[10rem] h-[8rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                            <img className="w-full h-full object-cover object-center" src={topblog.thumbnail}/>
                                                        </div>
                                                    </Link>
                                                    <div className="flex flex-col py-[0.3rem]">
                                                        <Link href={`/blogs/blog/${topblog.blog_id}`}>
                                                            <p className="font-inter_semi_bold text-[20px]">{topblog.title}</p>
                                                        </Link>
                                                        <p className="w-full font-inter_light text-[#a2a2a2] overflow-hidden h-[3rem] mb-[1rem] text-justify">{topblog.brief_desc}</p>
                                                        
                                                        <div className="flex gap-[0.7rem] items-center">
                                                            <Link href={`/profile/${topblog.user_id}`}>
                                                                <div className="w-[1.5rem] h-[1.5rem] rounded-[10rem] overflow-hidden">
                                                                    <img className="w-full h-full object-cover object-center" src={topblog.user_avt ? topblog.user_avt : "/images/default_person.webp"}/>
                                                                </div>
                                                            </Link>
                                                            <Link href={`/profile/${topblog.user_id}`}>
                                                                <p className="font-inter text-[15px]">{topblog.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                            </Link>
                                                            <div className="ml-auto flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px]">
                                                                <svg width="0.6rem" height="1rem" viewBox="0 0 10 16" fill={topblog.saved_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M6.875 0.25H2.875C1.875 0.25 1.36163 0.784418 0.868314 1.27773C0.375 1.77105 0.375 2.75 0.375 3.55179V15.75L4.82216 13.0473L9.375 15.75V3.55179C9.375 2.75 9.36831 1.74331 8.875 1.25C8.38169 0.756685 7.875 0.25 6.875 0.25Z" stroke="#A2A2A2" strokeWidth={topblog.saved_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                                </svg>
                                                                <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={topblog.upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={topblog.upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                                </svg>
                                                                <p className="ml-[-0.5rem]">{topblog.upvote_count}</p>
                                
                                                                <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                                </svg>
                                                                <p className="ml-[-0.5rem]">{topblog.comment_count}</p>
                                                                <p>{new Date(topblog.created_at).toLocaleDateString("en-GB")}</p>
                                                            </div>
                                                        </div>
                                                    </div>
            
                                                </div>
                                            ))
    
                                        )
    
                                    )

                                )}

                            </div>
                        </div>
                    </div>

                    <div className="flex flex-row h-[1.1rem] items-center mb-[1rem] mt-[2rem] left-0 mr-auto">
                        <div className="w-[.2rem] h-full bg-[#ff7104] rounded-[1rem] inline m-[0_0.2rem_0_0] float-left shrink-0"></div>
                        <h5 className="text-[1.25rem]/[1.25rem] whitespace-nowrap float-left font-semibold">For you</h5>
                    </div>
                    <div className="flex justify-between w-full">
                        <div className="flex flex-col gap-[3rem]">
                            {loadingBlog ? (
                                Array.from({ length: 2 }, (_, index) => (
                                    <div key={index} className="h-[8rem] animate-pulse bg-[#303030ff] flex gap-[1.5rem] rounded-[.5rem] items-center w-[48rem] p-0 pr-[1.5rem] m-0 border-0 bg-[hsl(0,0%,15%)]" style={{border: `1px solid #5b5b5b`}}>

                                    </div>
                                ))
                            ) : (
                                blog_error ? (
                                    <div className='w-[45rem] h-[10rem] p-[1rem_0] flex flex-col gap-[1rem] justify-center items-center overflow-hidden'>
                                        <div className="flex gap-[0.5rem] items-center justify-center">
                                            <p className="text-[64px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Error Loading</p>
                                            <svg width="2.75rem" height="2.75rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                            </svg>
                                        </div>
    
                                    </div>
                                ) : (
                                    blogs.length <= 0 ? (
                                        <div className='w-[45rem] h-[10rem] p-[1rem_0] flex flex-col gap-[1rem] justify-center items-center overflow-hidden'>
                                            <div className="flex gap-[0.5rem] items-center">
                                                <p className="text-[72px] font-inter_bold text-[#a2a2a2] leading-[4rem]">No Blogs</p>
                                                <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                    <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                </svg>
                                            </div>
                                            <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like there's no blog right now</p>

                                        </div>

                                    ) : (
                                        blogs.map((blog) => (
                                            <div key={blog.blog_id} className="flex gap-[1.5rem] rounded-[.5rem] items-center w-[48rem] p-0 pr-[1.5rem] m-0 border-0 bg-[hsl(0,0%,15%)]">
                                                <Link href={`/blogs/blog/${blog.blog_id}`}>
                                                    <div className="w-[11.875rem] h-[9.5rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                        <img className="w-full h-full object-cover object-center" src={blog.thumbnail}/>
                                                    </div>
                                                </Link>
                                                <div className="flex flex-col py-[0.3rem]">
                                                    <Link href={`/blogs/blog/${blog.blog_id}`}>
                                                        <p className="font-inter_semi_bold text-[20px]">{blog.title}</p>
                                                    </Link>
                                                    <p className="w-full font-inter_light text-[#a2a2a2] overflow-hidden h-[4.5rem] mb-[1rem] text-justify">{blog.brief_desc}</p>
                                                    
                                                    <div className="flex gap-[0.4rem] items-center">
                                                        <Link href={`/profile/${blog.user_id}`}>
                                                            <div className="w-[1.5rem] h-[1.5rem] rounded-[10rem] overflow-hidden">
                                                                <img className="w-full h-full object-cover object-center" src={blog.user_avt ? blog.user_avt : "/images/default_person.webp"}/>
                                                            </div>
                                                        </Link>
                                                        <Link href={`/profile/${blog.user_id}`}>
                                                            <p className="font-inter">{blog.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                        </Link>
                                                        <div className="ml-auto flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px]">
                                                            <svg width="0.6rem" height="1rem" viewBox="0 0 10 16" fill={blog.saved_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M6.875 0.25H2.875C1.875 0.25 1.36163 0.784418 0.868314 1.27773C0.375 1.77105 0.375 2.75 0.375 3.55179V15.75L4.82216 13.0473L9.375 15.75V3.55179C9.375 2.75 9.36831 1.74331 8.875 1.25C8.38169 0.756685 7.875 0.25 6.875 0.25Z" stroke="#A2A2A2" strokeWidth={blog.saved_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                            </svg>
                                                            <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={blog.upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={blog.upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                            </svg>
                                                            <p className="ml-[-0.5rem]">{blog.upvote_count}</p>
                            
                                                            <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                            </svg>
                                                            <p className="ml-[-0.5rem]">{blog.comment_count}</p>
                                                            <p>{new Date(blog.created_at).toLocaleDateString("en-GB")}</p>
                                                        </div>
                                                    </div>
                                                </div>
            
                                            </div>
                                        ))

                                    )
                                )
                            )}

                        </div>

                        <div className="flex flex-col gap-[0.5rem]">
                            <p className="font-inter_medium sticky top-[8rem]">Tags</p>
                            <div className="w-[17rem] h-fit flex flex-wrap gap-[.5rem] top-[10rem] sticky">
                                {loadingTag ? (
                                    Array.from({ length: 6 }, (_, index) => (
                                        <div key={index} className={`animate-pulse bg-[#303030ff] w-[${index * 3}rem] max-w-[5rem] h-[1.65rem] p-[0_1.25rem_0.1rem_1.25rem] mb-[.2rem] rounded-[20rem] flex items-center font-inter_light text-[14px] text-[#ddd] hover:brightness-[80%] cursor-pointer`} style={{border: `1px solid #fff`}}>
                                        </div>
                                    ))
                                ) : (
                                    tags.map((tag) => (
                                        <div key={tag.tag_id} onClick={() => router.push(`/blogs/tag/${tag.tag_name}`)} className="w-fit h-[1.65rem] p-[0_1.25rem_0.1rem_1.25rem] mb-[.2rem] rounded-[20rem] flex items-center font-inter_light text-[14px] text-[#ddd] hover:brightness-[80%] cursor-pointer" style={{border: `1px solid #fff`}}>
                                            {tag.tag_name}
                                        </div>
                                    ))
                                )}
                            </div>

                        </div>
                    </div>

                    {totalPages > 1 && (
                        <div className="flex justify-center gap-2 mt-4 mr-[19rem]">
                            {(() => {
                            const pages: (number | string)[] = [];
                            const delta = 1; // how many neighbors to show

                            for (let i = 1; i <= totalPages; i++) {
                                if (
                                i === 1 || // first page
                                i === totalPages || // last page
                                (i >= currentPage - delta && i <= currentPage + delta) // neighbors
                                ) {
                                pages.push(i);
                                } else if (
                                pages[pages.length - 1] !== "..." // prevent duplicate "..."
                                ) {
                                pages.push("...");
                                }
                            }

                            return pages.map((page, idx) =>
                                page === "..." ? (
                                <span key={idx} className="px-3 py-1">
                                    ...
                                </span>
                                ) : (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentPage(page as number)}
                                    className={`px-3 py-1 rounded ${
                                    page === currentPage
                                        ? "bg-[#4d4d4d] brightness-80 hover:cursor-pointer text-white"
                                        : "bg-[#4d4d4d] hover:brightness-80 hover:cursor-pointer"
                                    }`}
                                >
                                    {page}
                                </button>
                                )
                            );
                            })()}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}