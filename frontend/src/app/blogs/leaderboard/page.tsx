"use client";

import styles from "@/styles/Leaderboard.module.css"
import { useEffect } from "react";
import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";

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

export default function BlogLeaderboard(){

    const [blog_error, setBlogError] = useState(false);
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [top3blogs, setTop3Blogs] = useState<Blog[]>([]);
    const [loadingBlog, setLoadingBlog] = useState(true);

    useEffect(() => {
            const fetchBlogs = async () => {
                try {
                    const blog_res = await fetch(`/api/blog/leaderboard`, {cache: "no-store",
                        method: "GET",
                        headers: {'Content-Type': 'application/json'}});
                        
                    if (blog_res.status === 404) notFound();
        
                    if (!blog_res.ok) {
                        setBlogError(true);
                    }
                    else {
                        const blog_data = await blog_res.json();
                        setBlogs(blog_data.message);
                        setTop3Blogs([blog_data.message[1], blog_data.message[0], blog_data.message[2]]);
                    }
                    setLoadingBlog(false);
                    
                } catch (error) {
                    setBlogError(true);
                    setLoadingBlog(false);
                }
            };
    
            fetchBlogs();
        }, []);

    return (
        <>
            <div className="w-screen h-fit flex justify-center">
                <div className="w-[79rem] h-fit flex flex-col items-center gap-[1rem] overflow-hidden">
                    <div className="flex justify-center">
                        <div className={`w-[79rem] h-[45rem] flex flex-col justify-center items-center gap-[1rem] mt-[1rem] ${styles.BlogTopWrapper} ${(loadingBlog || blog_error) && "before:h-screen!"}`}>
                            <div className="flex gap-[0.5rem] items-center mr-auto">
                                <svg width="1.9rem" height="1.9rem" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M24.8 0.5V4.85001H31C30.9577 8.34995 30.3699 10.8182 29.2366 12.2547L29.0625 12.4625C28.1514 13.4853 26.5962 14.2123 24.3969 14.6435C23.3805 17.7572 20.5474 20.1296 17.0533 20.6792C17.0504 20.7184 17.05 20.7591 17.05 20.8C17.05 24.0033 19.8258 26.6 23.25 26.6V29.5H7.74996V26.6C11.1741 26.6 13.95 24.0033 13.95 20.8L13.9467 20.6792C10.4525 20.1296 7.61954 17.7572 6.60359 14.6432C4.40385 14.2123 2.84847 13.4854 1.93745 12.4625C0.690284 11.0624 0.0444657 8.5249 0 4.85001H6.19999V0.5H24.8ZM15.5 3.39996L13.7082 7.38457L9.30001 7.83119L12.6046 10.7312L11.6684 15L15.5 12.8076L19.3316 15L18.3954 10.737L21.7 7.83697L17.2918 7.39041L15.5 3.39996ZM6.19999 7.74996H3.31386L3.3475 7.95877C3.54628 9.14904 3.8513 9.99355 4.21756 10.4817L4.31898 10.6059C4.60496 10.927 5.14254 11.2294 5.939 11.4834L6.19999 11.5606V7.74996ZM27.6861 7.74996H24.8V11.5606L25.061 11.4834C25.8575 11.2294 26.395 10.927 26.681 10.6059L26.7824 10.4817C27.1487 9.99355 27.4537 9.14904 27.6524 7.95877L27.6861 7.74996Z" 
                                    fill="#FF7104"/>
                                </svg>
                                <p className="font-inter_semi_bold text-[25px]">Blog leaderboard</p>
                            </div>
                            {loadingBlog ? (
                                <>
                                    <svg width="3.5rem" height="2.68rem" viewBox="0 0 56 43" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-1 mt-[-3rem]">
                                        <path opacity="0.25" d="M48.0976 17.5956L44.5632 38.7996C44.4925 39.2226 44.274 39.6067 43.9467 39.8838C43.6194 40.1609 43.2045 40.313 42.7756 40.313H13.2228C12.794 40.313 12.379 40.1609 12.0517 39.8838C11.7245 39.6067 11.506 39.2226 11.4353 38.7996L7.90088 17.5956H7.919C8.68516 17.4676 9.40495 17.1428 10.0079 16.6531L18.9367 27.6255L26.1867 10.9392C26.7559 11.1861 27.3697 11.3136 27.9902 11.3136C28.6106 11.3136 29.2244 11.1861 29.7936 10.9392L37.0617 27.6255L45.986 16.6418C46.589 17.1315 47.3088 17.4563 48.0749 17.5843L48.0976 17.5956Z" fill="#E7AB29"/>
                                        <path d="M55.1867 13.1254C55.1876 12.1319 54.9551 11.152 54.5079 10.2647C54.0607 9.37747 53.4114 8.60766 52.6122 8.01732C51.813 7.42698 50.8863 7.03261 49.9068 6.86598C48.9273 6.69936 47.9224 6.76514 46.9729 7.05803C46.0235 7.35092 45.1562 7.86272 44.4408 8.55221C43.7254 9.24169 43.1819 10.0896 42.8542 11.0276C42.5265 11.9655 42.4237 12.9674 42.5541 13.9523C42.6845 14.9373 43.0444 15.8779 43.6048 16.6983L37.5352 24.1749L32.0773 11.6301C33.0728 10.7923 33.7865 9.66874 34.1218 8.41164C34.4572 7.15455 34.3979 5.82474 33.952 4.60248C33.5061 3.38022 32.6951 2.32462 31.6291 1.57876C30.5631 0.832903 29.2935 0.432861 27.9924 0.432861C26.6914 0.432861 25.4218 0.832903 24.3557 1.57876C23.2897 2.32462 22.4788 3.38022 22.0329 4.60248C21.587 5.82474 21.5277 7.15455 21.863 8.41164C22.1983 9.66874 22.9121 10.7923 23.9075 11.6301L18.4632 24.1681L12.3936 16.6915C13.1733 15.5491 13.5582 14.1831 13.4898 12.8016C13.4214 11.4202 12.9033 10.0989 12.0145 9.03915C11.1257 7.97935 9.91493 7.23907 8.5665 6.93106C7.21808 6.62304 5.80594 6.76417 4.54514 7.33295C3.28435 7.90173 2.24399 8.86699 1.58252 10.0817C0.921055 11.2965 0.674721 12.6941 0.881038 14.0618C1.08735 15.4295 1.73502 16.6922 2.72538 17.6578C3.71575 18.6233 4.99455 19.2387 6.36703 19.4103L9.64765 39.0963C9.78869 39.9426 10.2254 40.7115 10.88 41.2662C11.5346 41.8208 12.3648 42.1253 13.2228 42.1254H42.7756C43.6336 42.1253 44.4638 41.8208 45.1184 41.2662C45.7731 40.7115 46.2097 39.9426 46.3508 39.0963L49.6291 19.4193C51.1634 19.2277 52.5748 
                                        18.4824 53.5982 17.3234C54.6216 16.1644 55.1865 14.6716 55.1867 13.1254ZM27.9992 4.06294C28.5369 4.06294 29.0626 4.22239 29.5097 4.52113C29.9568 4.81987 30.3052 5.24448 30.511 5.74127C30.7168 6.23805 30.7706 6.7847 30.6657 7.31209C30.5608 7.83947 30.3019 8.32391 29.9217 8.70413C29.5414 9.08436 29.057 9.34329 28.5296 9.4482C28.0022 9.5531 27.4556 9.49926 26.9588 9.29348C26.462 9.08771 26.0374 8.73924 25.7387 8.29214C25.4399 7.84505 25.2805 7.3194 25.2805 6.78169C25.2805 6.06063 25.5669 5.3691 26.0768 4.85924C26.5866 4.34937 27.2782 4.06294 27.9992 4.06294ZM4.43672 13.1254C4.43672 12.5877 4.59617 12.0621 4.89491 11.615C5.19365 11.1679 5.61826 10.8194 6.11505 10.6136C6.61183 10.4079 7.15848 10.354 7.68587 10.4589C8.21325 10.5638 8.69769 10.8228 9.07791 11.203C9.45814 11.5832 9.71707 12.0676 9.82198 12.595C9.92688 13.1224 9.87304 13.6691 9.66726 14.1659C9.46149 14.6626 9.11302 15.0873 8.66592 15.386C8.21883 15.6847 7.69318 15.8442 7.15547 15.8442C6.43441 15.8442 5.74289 15.5577 5.23302 15.0479C4.72316 14.538 4.43672 13.8465 4.43672 13.1254ZM42.7756 38.5004H13.2228L10.0691 19.587L17.5298 28.7583C17.6987 28.9693 17.9128 29.1399 18.1562 29.2575C18.3997 29.3751 18.6664 29.4368 18.9367 29.4379C19.0185 29.4382 19.1003 29.4329 19.1814 29.4221C19.4902 29.3801 19.7829 29.2592 20.0314 29.0711C20.2798 28.883 20.4755 28.634 20.5997 28.3482L27.238 13.0779C27.7435 13.1413 28.2549 13.1413 28.7605 13.0779L35.3987 28.3482C35.5229 28.634 35.7186 28.883 35.9671 29.0711C36.2155 29.2592 36.5083 29.3801 36.817 29.4221C36.8981 29.4329 36.9799 29.4382 37.0617 29.4379C37.3321 29.4368 37.5988 29.3751 37.8422 29.2575C38.0856 29.1399 38.2997 28.9693 38.4687 28.7583L45.9294 19.5779L42.7756 38.5004ZM48.843 15.8442C48.3052 15.8442 47.7796 15.6847 47.3325 15.386C46.8854 15.0873 46.5369 14.6626 46.3312 14.1659C46.1254 13.6691 46.0715 13.1224 46.1765 12.595C46.2814 12.0676 46.5403 11.5832 46.9205 11.203C47.3007 10.8228 47.7852 10.5638 48.3126 10.4589C48.84 10.354 49.3866 10.4079 49.8834 10.6136C50.3802 10.8194 50.8048 11.1679 51.1035 11.615C51.4023 12.0621 51.5617 12.5877 51.5617 13.1254C51.5617 13.8465 51.2753 14.538 50.7654 15.0479C50.2555 15.5577 49.564 15.8442 48.843 15.8442Z" 
                                        fill="#E7AB29"/>
                                    </svg>
                                    <div className="flex w-[79rem] justify-around items-end overflow-visible mr-[1rem]">
                                        {Array.from({ length: 3 }, (_, index) => (
                                            index === 0 ? (
                                                <div key={index} className="flex flex-col items-center gap-[.75rem] relative mb-[1rem]">
                                                    <div className="animate-pulse w-[20rem] h-[24rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] bg-[#45415d] hover:scale-[1.05] hover:cursor-pointer hover:border-[.3rem] hover:border-[#ff7104] hover:transisiton-[scale_150ms_ease-in-out]" style={{border: `0.3125rem solid #fff8f8`}}>
                                                    </div>
                                                </div>
                                            )
                                            :
                                            index === 1 ? (
                                                <div key={index} className=" flex flex-col items-center gap-[.75rem] relative ml-[-1.5rem]">
                                                    <div className="animate-pulse w-[20.8rem] h-[26rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] bg-[#45415d] hover:scale-[1.05] hover:cursor-pointer hover:border-[.3rem] hover:border-[#ff7104] hover:transisiton-[scale_150ms_ease-in-out]" style={{border: `0.3125rem solid #f0a80e`}}>
                                                    </div>
                                                </div>
                                            )
                                            :
                                            (
                                                <div key={index} className="flex flex-col  items-center gap-[.75rem] relative mb-[1rem]">
                                                    <div className="animate-pulse w-[17.6rem] h-[22rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] bg-[#45415d] hover:scale-[1.05] hover:cursor-pointer hover:border-[.3rem] hover:border-[#ff7104] hover:transisiton-[scale_150ms_ease-in-out]" style={{border: `0.3125rem solid #a05822`}}>
                                                    </div>
                                                </div>
                                            )
                                        ))}
                                    </div>
                                </>
                            ) : (
                                blog_error ? (
                                    <div className="w-[79rem] h-[26.6rem] flex justify-center pt-[5.2rem]">
                                        <div className='w-[45rem] h-[10rem] p-[1rem_0] flex flex-col gap-[1rem] justify-center items-center overflow-hidden'>
                                            <div className="flex gap-[0.5rem] items-center">
                                                <p className="text-[72px] font-inter_bold text-white leading-[4rem]">Error Loading</p>
                                                <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1] pt-[.2rem]">
                                                    <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#fff"/>
                                                </svg>
                                            </div>
        
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <svg width="3.5rem" height="2.68rem" viewBox="0 0 56 43" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-1 mt-[-3rem]">
                                            <path opacity="0.25" d="M48.0976 17.5956L44.5632 38.7996C44.4925 39.2226 44.274 39.6067 43.9467 39.8838C43.6194 40.1609 43.2045 40.313 42.7756 40.313H13.2228C12.794 40.313 12.379 40.1609 12.0517 39.8838C11.7245 39.6067 11.506 39.2226 11.4353 38.7996L7.90088 17.5956H7.919C8.68516 17.4676 9.40495 17.1428 10.0079 16.6531L18.9367 27.6255L26.1867 10.9392C26.7559 11.1861 27.3697 11.3136 27.9902 11.3136C28.6106 11.3136 29.2244 11.1861 29.7936 10.9392L37.0617 27.6255L45.986 16.6418C46.589 17.1315 47.3088 17.4563 48.0749 17.5843L48.0976 17.5956Z" fill="#E7AB29"/>
                                            <path d="M55.1867 13.1254C55.1876 12.1319 54.9551 11.152 54.5079 10.2647C54.0607 9.37747 53.4114 8.60766 52.6122 8.01732C51.813 7.42698 50.8863 7.03261 49.9068 6.86598C48.9273 6.69936 47.9224 6.76514 46.9729 7.05803C46.0235 7.35092 45.1562 7.86272 44.4408 8.55221C43.7254 9.24169 43.1819 10.0896 42.8542 11.0276C42.5265 11.9655 42.4237 12.9674 42.5541 13.9523C42.6845 14.9373 43.0444 15.8779 43.6048 16.6983L37.5352 24.1749L32.0773 11.6301C33.0728 10.7923 33.7865 9.66874 34.1218 8.41164C34.4572 7.15455 34.3979 5.82474 33.952 4.60248C33.5061 3.38022 32.6951 2.32462 31.6291 1.57876C30.5631 0.832903 29.2935 0.432861 27.9924 0.432861C26.6914 0.432861 25.4218 0.832903 24.3557 1.57876C23.2897 2.32462 22.4788 3.38022 22.0329 4.60248C21.587 5.82474 21.5277 7.15455 21.863 8.41164C22.1983 9.66874 22.9121 10.7923 23.9075 11.6301L18.4632 24.1681L12.3936 16.6915C13.1733 15.5491 13.5582 14.1831 13.4898 12.8016C13.4214 11.4202 12.9033 10.0989 12.0145 9.03915C11.1257 7.97935 9.91493 7.23907 8.5665 6.93106C7.21808 6.62304 5.80594 6.76417 4.54514 7.33295C3.28435 7.90173 2.24399 8.86699 1.58252 10.0817C0.921055 11.2965 0.674721 12.6941 0.881038 14.0618C1.08735 15.4295 1.73502 16.6922 2.72538 17.6578C3.71575 18.6233 4.99455 19.2387 6.36703 19.4103L9.64765 39.0963C9.78869 39.9426 10.2254 40.7115 10.88 41.2662C11.5346 41.8208 12.3648 42.1253 13.2228 42.1254H42.7756C43.6336 42.1253 44.4638 41.8208 45.1184 41.2662C45.7731 40.7115 46.2097 39.9426 46.3508 39.0963L49.6291 19.4193C51.1634 19.2277 52.5748 
                                            18.4824 53.5982 17.3234C54.6216 16.1644 55.1865 14.6716 55.1867 13.1254ZM27.9992 4.06294C28.5369 4.06294 29.0626 4.22239 29.5097 4.52113C29.9568 4.81987 30.3052 5.24448 30.511 5.74127C30.7168 6.23805 30.7706 6.7847 30.6657 7.31209C30.5608 7.83947 30.3019 8.32391 29.9217 8.70413C29.5414 9.08436 29.057 9.34329 28.5296 9.4482C28.0022 9.5531 27.4556 9.49926 26.9588 9.29348C26.462 9.08771 26.0374 8.73924 25.7387 8.29214C25.4399 7.84505 25.2805 7.3194 25.2805 6.78169C25.2805 6.06063 25.5669 5.3691 26.0768 4.85924C26.5866 4.34937 27.2782 4.06294 27.9992 4.06294ZM4.43672 13.1254C4.43672 12.5877 4.59617 12.0621 4.89491 11.615C5.19365 11.1679 5.61826 10.8194 6.11505 10.6136C6.61183 10.4079 7.15848 10.354 7.68587 10.4589C8.21325 10.5638 8.69769 10.8228 9.07791 11.203C9.45814 11.5832 9.71707 12.0676 9.82198 12.595C9.92688 13.1224 9.87304 13.6691 9.66726 14.1659C9.46149 14.6626 9.11302 15.0873 8.66592 15.386C8.21883 15.6847 7.69318 15.8442 7.15547 15.8442C6.43441 15.8442 5.74289 15.5577 5.23302 15.0479C4.72316 14.538 4.43672 13.8465 4.43672 13.1254ZM42.7756 38.5004H13.2228L10.0691 19.587L17.5298 28.7583C17.6987 28.9693 17.9128 29.1399 18.1562 29.2575C18.3997 29.3751 18.6664 29.4368 18.9367 29.4379C19.0185 29.4382 19.1003 29.4329 19.1814 29.4221C19.4902 29.3801 19.7829 29.2592 20.0314 29.0711C20.2798 28.883 20.4755 28.634 20.5997 28.3482L27.238 13.0779C27.7435 13.1413 28.2549 13.1413 28.7605 13.0779L35.3987 28.3482C35.5229 28.634 35.7186 28.883 35.9671 29.0711C36.2155 29.2592 36.5083 29.3801 36.817 29.4221C36.8981 29.4329 36.9799 29.4382 37.0617 29.4379C37.3321 29.4368 37.5988 29.3751 37.8422 29.2575C38.0856 29.1399 38.2997 28.9693 38.4687 28.7583L45.9294 19.5779L42.7756 38.5004ZM48.843 15.8442C48.3052 15.8442 47.7796 15.6847 47.3325 15.386C46.8854 15.0873 46.5369 14.6626 46.3312 14.1659C46.1254 13.6691 46.0715 13.1224 46.1765 12.595C46.2814 12.0676 46.5403 11.5832 46.9205 11.203C47.3007 10.8228 47.7852 10.5638 48.3126 10.4589C48.84 10.354 49.3866 10.4079 49.8834 10.6136C50.3802 10.8194 50.8048 11.1679 51.1035 11.615C51.4023 12.0621 51.5617 12.5877 51.5617 13.1254C51.5617 13.8465 51.2753 14.538 50.7654 15.0479C50.2555 15.5577 49.564 15.8442 48.843 15.8442Z" 
                                            fill="#E7AB29"/>
                                        </svg>
                                        <div className="flex w-[79rem] justify-around items-end overflow-visible mr-[1rem]">
                                            {top3blogs.map((top3, index) => (
                                                index === 0 ? (
                                                    <Link key={top3.blog_id} href={`/blogs/blog/${top3.blog_id}`}>
                                                        <div className="flex flex-col items-center gap-[.75rem] relative mb-[1rem]">
                                                            <div className="w-[20rem] h-[24rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] bg-[#45415d] hover:scale-[1.05] hover:cursor-pointer hover:border-[.3rem] hover:border-[#ff7104] hover:transisiton-[scale_150ms_ease-in-out]" style={{border: `0.3125rem solid #fff8f8`}}>
                                                                <div className="w-full h-[50%]">
                                                                    <img className="w-[102%] h-[102%] object-cover object-center" src={top3.thumbnail}/>
                                                                </div>
                                                                <div className="flex flex-col px-[1rem] py-[0.5rem]">
                                                                    <p className="font-inter_bold text-[18px]/[1.5rem] w-full line-clamp-2 text-ellipsis whitespace-normal">{top3.title}</p>
                                                                    <p className="font-inter text-[14px] text-[#a2a2a2] max-h-[5.5rem] overflow-hidden">{top3.brief_desc}</p>
                                                                    <div className="flex gap-[.4rem] items-center absolute bottom-[.5rem] w-[91%] justify-center">
                                                                        <div className="w-[1.5rem] h-[1.5rem] rounded-[10rem] overflow-hidden ">
                                                                            <img className="w-full h-full object-cover object-center" src={top3.user_avt ? top3.user_avt : "/images/default_person.webp"}/>
                                                                        </div>
                                                                        <p className="font-inter">{top3.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <img className="w-[3.5rem] h-[3.5rem]" src="/svg/2nd.svg"/>
                                                        </div>
                                                    </Link>
            
                                                )
                                                :
                                                index === 1 ? (
                                                    <Link key={top3.blog_id} href={`/blogs/blog/${top3.blog_id}`}>
                                                        <div className="flex flex-col items-center gap-[.75rem] relative ml-[-1.5rem]">
                                                            <div className="w-[20.8rem] h-[26rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] bg-[#45415d] hover:scale-[1.05] hover:cursor-pointer hover:border-[.3rem] hover:border-[#ff7104] hover:transisiton-[scale_150ms_ease-in-out]" style={{border: `0.3125rem solid #f0a80e`}}>
                                                                <div className="w-full h-[50%]">
                                                                    <img className="w-[102%] h-[102%] object-cover object-center" src={top3.thumbnail}/>
                                                                </div>
                                                                <div className="flex flex-col px-[1rem] py-[0.5rem]">
                                                                    <p className="font-inter_bold text-[18px]/[1.5rem] w-full line-clamp-2 text-ellipsis whitespace-normal">{top3.title}</p>
                                                                    <p className="font-inter text-[14px] text-[#a2a2a2] max-h-[6.5rem] overflow-hidden">{top3.brief_desc}</p>
                                                                    <div className="flex gap-[.4rem] items-center absolute bottom-[.5rem] w-[91%] justify-center">
                                                                        <div className="w-[1.5rem] h-[1.5rem] rounded-[10rem] overflow-hidden">
                                                                            <img className="w-full h-full object-cover object-center" src={top3.user_avt ? top3.user_avt : "/images/default_person.webp"} />
                                                                        </div>
                                                                        <p className="font-inter">{top3.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <img className="w-[3.5rem] h-[3.5rem]" src="/svg/1st.svg"/>
                                                        </div>
                                                    </Link>
                                                )
                                                :
                                                (
                                                    <Link key={top3.blog_id} href={`/blogs/blog/${top3.blog_id}`}>
                                                        <div className="flex flex-col items-center gap-[.75rem] relative mb-[1rem]">
                                                            <div className="w-[17.6rem] h-[22rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] bg-[#45415d] hover:scale-[1.05] hover:cursor-pointer hover:border-[.3rem] hover:border-[#ff7104] hover:transisiton-[scale_150ms_ease-in-out]" style={{border: `0.3125rem solid #a05822`}}>
                                                            <div className="w-full h-[50%]">
                                                                    <img className="w-[102%] h-[102%] object-cover object-center" src={top3.thumbnail}/>
                                                                </div>
                                                                <div className="flex flex-col px-[1rem] py-[0.5rem]">
                                                                    <p className="font-inter_bold text-[18px]/[1.5rem] w-full line-clamp-2 text-ellipsis whitespace-normal">{top3.title}</p>
                                                                    <p className="font-inter text-[14px] text-[#a2a2a2] max-h-[4rem] overflow-hidden">{top3.brief_desc}</p>
                                                                    <div className="flex gap-[.4rem] items-center absolute bottom-[.5rem] w-[91%] justify-center">
                                                                        <div className="w-[1.5rem] h-[1.5rem] rounded-[10rem] overflow-hidden">
                                                                            <img className="w-full h-full object-cover object-center" src={top3.user_avt ? top3.user_avt : "/images/default_person.webp"}/>
                                                                        </div>
                                                                        <p className="font-inter">{top3.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <img className="w-[3.5rem] h-[3.5rem]" src="/svg/3rd.svg"/>
                                                        </div>
                                                    </Link>
            
                                                )
                                            ))}
                                            
                                        </div>
                                    </>
                                )
                            )}
                        </div>
            
                    </div>

                    <div className="flex justify-center w-full">
                        <div className="flex flex-col gap-[2rem]">
                            {blogs.map((blog, index) => (
                                <div key={blog.blog_id} className="flex gap-[1.5rem] w-[60rem] p-[0.65rem_1rem_0.65rem_1.5rem] rounded-[.5rem] items-center hover:border-[1px] hover:border-[#fff] hover:scale-[1.01] hover:cursor-pointer" style={{border: `1px solid #5b5b5b`}}>
                                    <p className="font-hammer text-[#ff7104] text-[20px]">{index + 1}</p>
                                    <Link href={`/blogs/blog/${blog.blog_id}`}>
                                        <div className="w-[9rem] h-[7rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                            <img className="w-full h-full object-center object-cover block" src={blog.thumbnail}/>
                                        </div>
                                    </Link>
                                    <div className="flex flex-col py-[0.3rem]">
                                        <Link href={`/blogs/blog/${blog.blog_id}`}>
                                            <p className="font-inter_semi_bold text-[20px]">{blog.title}</p>
                                        </Link>
                                        <p className="font-inter_light w-full text-[#a2a2a2] overflow-hidden h-[3rem] mb-[1rem] text-justify">{blog.brief_desc}</p>
                                        
                                        <div className="flex gap-[0.4rem] items-center">
                                            <Link href={`/profile/${blog.user_id}`}>
                                                <div className="w-[1.5rem] h-[1.5rem] rounded-[10rem] overflow-hidden">
                                                    <img src={blog.user_avt ? blog.user_avt : "/images/default_person.webp"}/>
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
                                                <p>{new Date(blog.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                            ))}

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}