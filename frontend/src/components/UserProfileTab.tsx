"use client";

import { useState, useEffect, RefObject } from "react";
import Link from "next/link";
import DelBlogButton from "./DeleteBlogButton";
import UserReviewButton from "./UserReviewButton";
import UserCommentButton from "./UserCommentButton";

type Tag = {
    tag_id: number;
    tag_name: string;
}

type Blog = {
    blog_id: number;
    title: string;
    username: string;
    brief_desc: string;
    content: string;
    created_at: string;
    upvote_count: number;
    upvote_status: boolean;
    downvote_count: number;
    comment_count: number;
    related_blog: number[];
    tags: Tag[];
    thumbnail: string;
};

type Comment = {
    comment_id: number;
    blog: number;
    blog_thumbnail: string;
    blog_title: string;
    user: string;
    created_at: string;
    content: string;
    upvote_count: number;
    comment_count: number;
    user_avt: string;
    upvote_status: boolean;
}

type Review = {
    id: number;
    movie_id: number;
    movie_title: string;
    poster_path: string;
    title: string;
    content: string;
    rating_value: number;
    updated_at: string;
}

type Saved = {
    id: number;
    user: string;
    blog: {
        blog_id: number;
        title: string;
        user: string;
        brief_desc: string;
        thumbnail: string;
        upvote_count: number;
        comment_count: number;
        user_avt: string;
        user_id: number;
        upvote_status: boolean;
    },
    saved_at: string;
}

interface BaseActivity {
  id: number;
  created_at: string;
}

interface BlogActivity extends BaseActivity {
  type: "blog";
  blog: Blog;
}

interface CommentActivity extends BaseActivity {
  type: "comment";
  comment: Comment;
}

interface ReviewActivity extends BaseActivity {
  type: "review";
  review: Review;
}

type Activity = BlogActivity | CommentActivity | ReviewActivity;

interface ContentMap {
    Activities: Activity[],
    Reviews: Review[],
    Blogs: Blog[],
    Comments: Comment[],
    Saved: Saved[],
}

interface UserProfileTabProp {
    userID: number;
    username: string;
    isUserProfile: boolean;
    refetchProfile: () => void;
}

export default function UserProfileTab({userID, username, isUserProfile, refetchProfile}: UserProfileTabProp){
    const [activeTab, setActiveTab] = useState<keyof ContentMap>('Activities');

    const [activities, setActivities] = useState<Activity[]>([]);
    const [blogs, setBlogs] = useState([]);
    const [comments, setComments] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [saved, setSaved] = useState([]);

    const baseTabs: (keyof ContentMap)[] = ['Activities', 'Blogs', 'Comments', 'Reviews'];
    const tabs: (keyof ContentMap)[] = isUserProfile ? [...baseTabs, 'Saved'] : baseTabs;

    // const tabs = ['Activities', 'Blogs', 'Comments', 'Reviews', 'Saved'];

    // async function fetchReviews() {
    //     const res = await fetch(`/api/review/search?userID=${userID}`, {
    //         method: 'GET',
    //         credentials: 'include',
    //     });

    //     const data = await res.json();

    //     if (res.ok && data.success) {
    //         setReviews(data.message.results);
    //     }
    // }

    // async function fetchBlogs() {
    //     const res = await fetch(`/api/blog/search?user=${username}`, {
    //         method: 'GET',
    //         credentials: 'include',
    //     });

    //     const data = await res.json();

    //     if (res.ok && data.success) {
    //         setBlogs(data.message.results);
    //     }
    // }

    // async function fetchComments() {
    //     const res = await fetch(`/api/blog/comment/getbyUser?user=${username}`, {
    //         method: 'GET',
    //         credentials: 'include',
    //     });

    //     const data = await res.json();

    //     if (res.ok && data.success) {
    //         setComments(data.message.results);
    //     }
    // }

    async function fetchAll() {
        const [reviewsRes, blogsRes, commentsRes] = await Promise.all([
            fetch(`/api/review/search?userID=${userID}&page_size=100`, { method: "GET", credentials: "include" }),
            fetch(`/api/blog/search?user=${username}`, { method: "GET", credentials: "include" }),
            fetch(`/api/blog/comment/getbyUser?user=${username}`, { method: "GET", credentials: "include" }),
        ]);

        const [reviewsData, blogsData, commentsData] = await Promise.all([
            reviewsRes.json(),
            blogsRes.json(),
            commentsRes.json(),
        ]);

        if (reviewsRes.ok && reviewsData.success) {
            setReviews(reviewsData.message.results);
        }
        if (blogsRes.ok && blogsData.success) {
            setBlogs(blogsData.message.results);
        }
        if (commentsRes.ok && commentsData.success) {
            setComments(commentsData.message.results);
        }

        // Merge all into activities with type tag
        const newActivities: Activity[] = [
        ...(blogsData?.message?.results || []).map((b: Blog) => ({ type: "blog" as const, blog: b, id: `blog-${b.blog_id}`, created_at: b.created_at })),
        ...(commentsData?.message?.results || []).map((c: Comment) => ({ type: "comment" as const, comment: c, id: `comment-${c.comment_id}`, created_at: c.created_at })),
        ...(reviewsData?.message?.results || []).map((r: Review) => ({ type: "review" as const, review: r, id: `review-${r.id}`, created_at: r.updated_at })),
        ];

        // Sort by created_at if you want recent first
        newActivities.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

        setActivities(newActivities);
    }

    async function fetchSaved() {
        const res = await fetch(`/api/blog/save`, {
            method: 'GET',
            credentials: 'include',
        });

        const data = await res.json();

        if (res.ok && data.success) {
            setSaved(data.message.results);
        }
    }

    useEffect(() => {
    
        // fetchReviews();
        // fetchBlogs();
        // fetchComments();

        fetchAll();

        if (isUserProfile) {
            fetchSaved();
        }

    }, [userID, username, isUserProfile]);

    const contentData: ContentMap = {
        Activities: activities,
        Reviews: reviews,
        Blogs: blogs,
        Comments: comments,
        Saved: saved,
    }

    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = activeTab === "Activities" ? 4
                    : activeTab === "Blogs" || activeTab === "Saved" ? 3
                    : activeTab === "Comments" ? 6
                    : 4;
    
    useEffect(() => {
        setCurrentPage(1); // reset when tab changes
    }, [activeTab]);

    const subpage = contentData[activeTab] ?? [];

    // Pagination logic
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = subpage.slice(startIndex, endIndex);

    const totalPages = Math.ceil(subpage.length / itemsPerPage);
    
    return (
        <>
            {/* Navigation Tabs */}
            <div className="flex gap-[1rem]">
                 {(tabs as (keyof ContentMap)[]).map((tab) => (
                    <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`font-inter_bold text-[#a2a2a2] relative ${
                        activeTab === tab
                        ? `text-white after:content-[''] after:w-full after:h-[.15rem] after:rounded-[20rem] after:absolute after:left-0 after:bottom-0 after:bg-[#ff7104]`
                        : 'cursor-pointer hover:brightness-[80%]'
                    }`}
                    >
                    {tab}
                    </button>
                ))}
            </div>
            <div className="w-[200rem] h-[0.1rem] bg-[#ffffff]"></div>
            

            <div className="space-y-6">
                {paginatedData.length > 0 ? (
                    paginatedData.map((activity, index) => {
                        switch (activeTab) {
                            case "Activities": {
                                switch ((activity as Activity).type) {
                                    case "review":
                                        return(
                                            <div key={(activity as Activity).id} className="flex relative gap-[1rem] w-[40rem] h-fit p-[0.5rem_1rem_0.45rem_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                                    <div className="w-[3.75rem] h-[5.625rem] rounded-[.3rem] overflow-hidden shrink-0">
                                                        <Link href={`/movies/movie/${(activity as ReviewActivity).review.movie_id}`}>
                                                            {(activity as ReviewActivity).review.poster_path ? (
                                                                <img src={(activity as ReviewActivity).review.poster_path} />
                                                            ) : (
                                                                <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                                    <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                                </svg>
                                                            )}
                                                        </Link>
                                                    </div>
                                                    <div className="flex flex-col py-[0.3rem]">
                                                        <Link href={`/movies/movie/${(activity as ReviewActivity).review.movie_id}`} >
                                                            <p className="font-inter_bold text-[16px] mt-[-0.4rem]">{(activity as ReviewActivity).review.title}</p>
                                                        </Link>
                                                        <div className="flex font-inter gap-[0.1rem] items-center">
                                                            <svg width="1.1875rem" height="1.125rem" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M8.61816 0.893555C8.94027 0.247352 9.86149 0.247352 10.1836 0.893555L12.2461 5.03027C12.4165 5.37213 12.7493 5.60417 13.1289 5.64648L17.5049 6.13477C18.2647 6.21945 18.5582 7.16952 17.9785 7.66797L14.5732 10.5947C14.2589 10.865 14.1193 11.2867 14.209 11.6914L15.2246 16.2773C15.3839 16.9967 14.6372 17.5789 13.9785 17.249L9.90527 15.2061C9.58788 15.0469 9.21388 15.0469 8.89648 15.2061L4.82422 17.249C4.16545 17.5794 3.41784 16.9969 3.57715 16.2773L4.59277 11.6914C4.68244 11.2866 4.54288 10.865 4.22852 10.5947L0.823242 7.66797C0.243524 7.16953 0.537068 6.21949 1.29688 6.13477L5.67285 5.64648C6.05247 5.60417 6.38526 5.37213 6.55566 5.03027L8.61816 0.893555Z" fill="#FEEC30" stroke="#4D4D4D" strokeWidth="0.25" strokeMiterlimit="16"/>
                                                            </svg>
                                                            <p>{(activity as ReviewActivity).review.rating_value}<span className="text-[10px] text-[#a2a2a2]">/10</span></p>
                                                        </div>
                                                        <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-[2.5rem] text-justify">{(activity as ReviewActivity).review.content}</p>

                                                    </div>
                                            </div>
                                        )

                                    case "blog":
                                        return (
                                            <div key={(activity as BlogActivity).blog.blog_id} className="flex relative gap-[1rem] w-[40rem] p-[0.5rem_1rem_0.5rem_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                                    <Link href={`/blogs/blog/${(activity as BlogActivity).blog.blog_id}`}>
                                                        {(activity as BlogActivity).blog.thumbnail ? (
                                                            <div className="w-[7.5rem] h-[6rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                                <img className="w-full h-full object-cover object-center block" src={(activity as BlogActivity).blog.thumbnail}/>
                                                            </div>
                                                        ) : (
                                                            <div className="w-[7.5rem] h-[6rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)] flex items-center justify-center">
                                                                <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                                    <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </Link>
                                                <div className="flex flex-col py-[0.3rem]">
                                                    <Link href={`/blogs/blog/${(activity as BlogActivity).blog.blog_id}`}>
                                                        <p className="font-inter_bold text-[16px] mt-[-0.4rem]">{(activity as BlogActivity).blog.title}</p>
                                                        <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-[2.5rem] text-justify">{(activity as BlogActivity).blog.brief_desc ?? ""}</p>
                                                    </Link>
                                                    
                                                    <div className=" flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px] mt-[1rem]">
                                                        <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={(activity as BlogActivity).blog.upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={(activity as BlogActivity).blog.upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                        <p className="ml-[-0.5rem]">{(activity as BlogActivity).blog.upvote_count}</p>

                                                        <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                        </svg>
                                                        <p className="ml-[-0.5rem]">{(activity as BlogActivity).blog.comment_count}</p>
                                                        <p>{new Date((activity as BlogActivity).blog.created_at).toLocaleDateString()}</p>
                                                    </div>
                                                </div>

                                            </div>
                                            
                                        )
                                    
                                    case "comment":
                                        return (
                                            <Link key={(activity as CommentActivity).comment.comment_id} href={`/blogs/blog/${(activity as CommentActivity).comment.blog}`}>
                                                <div className="flex relative gap-[1rem] w-[40rem] p-[0.5rem_1rem_0_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                                    <div className="w-[5rem] h-[4rem] shrink-0 rounded-[.3rem] overflow-hidden">
                                                        <img src={(activity as CommentActivity).comment.blog_thumbnail}/>
                                                    </div>
                                                    <div className="flex flex-col py-[0.3rem]">
                                                        <p className="font-inter_bold text-[14px] mt-[-0.4rem]">{(activity as CommentActivity).comment.blog_title}</p>
                                                        <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-fit max-h-[3.8rem] text-justify">{(activity as CommentActivity).comment.content}</p>
                                                        
                                                        <div className=" flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px] mt-[0.2rem]">
                                                            <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={(activity as CommentActivity).comment.upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={(activity as CommentActivity).comment.upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                            </svg>
                                                            <p className="ml-[-0.5rem]">{(activity as CommentActivity).comment.upvote_count}</p>

                                                            <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                            </svg>
                                                            <p className="ml-[-0.5rem]">{(activity as CommentActivity).comment.comment_count}</p>
                                                            <p>{new Date((activity as CommentActivity).comment.created_at).toLocaleDateString()}</p>
                                                        </div>
                                                    </div>

                                                </div>
                                            </Link>
                                        )
                                    
                                    default:
                                        break;
                                }
                            }
                            
                            case "Reviews":
                                return(
                                    <div key={(activity as Review).id} className="flex relative gap-[1rem] w-[40rem] h-fit p-[0.5rem_1rem_0.45rem_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                            <div className="w-[3.75rem] h-[5.625rem] rounded-[.3rem] overflow-hidden shrink-0">
                                                <Link href={`/movies/movie/${(activity as Review).movie_id}`}>
                                                    {(activity as Review).poster_path ? (
                                                        <img src={(activity as Review).poster_path} />
                                                    ) : (
                                                        <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                            <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                        </svg>
                                                    )}
                                                </Link>
                                            </div>
                                            <div className="flex flex-col py-[0.3rem]">
                                                <Link href={`/movies/movie/${(activity as Review).movie_id}`} >
                                                    <p className="font-inter_bold text-[16px] mt-[-0.4rem]">{(activity as Review).title}</p>
                                                </Link>
                                                <div className="flex font-inter gap-[0.1rem] items-center">
                                                    <svg width="1.1875rem" height="1.125rem" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M8.61816 0.893555C8.94027 0.247352 9.86149 0.247352 10.1836 0.893555L12.2461 5.03027C12.4165 5.37213 12.7493 5.60417 13.1289 5.64648L17.5049 6.13477C18.2647 6.21945 18.5582 7.16952 17.9785 7.66797L14.5732 10.5947C14.2589 10.865 14.1193 11.2867 14.209 11.6914L15.2246 16.2773C15.3839 16.9967 14.6372 17.5789 13.9785 17.249L9.90527 15.2061C9.58788 15.0469 9.21388 15.0469 8.89648 15.2061L4.82422 17.249C4.16545 17.5794 3.41784 16.9969 3.57715 16.2773L4.59277 11.6914C4.68244 11.2866 4.54288 10.865 4.22852 10.5947L0.823242 7.66797C0.243524 7.16953 0.537068 6.21949 1.29688 6.13477L5.67285 5.64648C6.05247 5.60417 6.38526 5.37213 6.55566 5.03027L8.61816 0.893555Z" fill="#FEEC30" stroke="#4D4D4D" strokeWidth="0.25" strokeMiterlimit="16"/>
                                                    </svg>
                                                    <p>{(activity as Review).rating_value}<span className="text-[10px] text-[#a2a2a2]">/10</span></p>
                                                </div>
                                                <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-[2.5rem] text-justify">{(activity as Review).content}</p>

                                                {isUserProfile && (
                                                    <div className="flex gap-[0.7rem] absolute top-2 right-2">
                                                        <UserReviewButton userID={userID} movieTitle={(activity as Review).movie_title} movieID={(activity as Review).movie_id} refetchReviews={fetchAll} refetchProfile={refetchProfile} ></UserReviewButton>
                                                    </div>
                                                )}
                                            </div>
                                    </div>
                                )
                            
                            
                            case "Blogs":
                                return (
                                    <div key={(activity as Blog).blog_id} className="flex relative gap-[1rem] w-[40rem] p-[0.5rem_1rem_0.5rem_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                            <Link href={`/blogs/blog/${(activity as Blog).blog_id}`}>
                                                {(activity as Blog).thumbnail ? (
                                                    <div className="w-[7.5rem] h-[6rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                        <img className="w-full h-full object-cover object-center block" src={(activity as Blog).thumbnail}/>
                                                    </div>
                                                ) : (
                                                    <div className="w-[7.5rem] h-[6rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)] flex items-center justify-center">
                                                        <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                            <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                        </svg>
                                                    </div>
                                                )}
                                            </Link>
                                        <div className="flex flex-col py-[0.3rem]">
                                            <Link href={`/blogs/blog/${(activity as Blog).blog_id}`}>
                                                <p className="font-inter_bold text-[16px] mt-[-0.4rem]">{(activity as Blog).title}</p>
                                                <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-[2.5rem] text-justify">{(activity as Blog).brief_desc ?? ""}</p>
                                            </Link>
                                            
                                            <div className=" flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px] mt-[1rem]">
                                                <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={(activity as Blog).upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={(activity as Blog).upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                <p className="ml-[-0.5rem]">{(activity as Blog).upvote_count}</p>

                                                <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                </svg>
                                                <p className="ml-[-0.5rem]">{(activity as Blog).comment_count}</p>
                                                <p>{new Date((activity as Blog).created_at).toLocaleDateString()}</p>
                                                {isUserProfile && (
                                                    <div className="flex gap-[0.7rem] absolute top-0 right-2">
                                                        <Link href={{ pathname: "/blogs/editblog", query: { blogID: (activity as Blog).blog_id } }}>
                                                            <div className="w-[1.75rem] h-[1.75rem] rounded-[.3rem] bg-[#00000020] flex justify-center items-center hover:brightness-[80%] cursor-pointer">
                                                                <svg width="0.56rem" height="0.75rem" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M8.11786 3.75227L8.8685 2.39857C8.94124 2.2711 8.96058 2.12002 8.9223 1.97834C8.88402 1.83666 8.79123 1.71588 8.6642 1.64238L6.3948 0.356532C6.26733 0.283793 6.11625 0.26445 5.97457 0.302729C5.83289 0.341009 5.71211 0.433798 5.63861 0.560833L4.86855 1.88525L8.11786 3.75227ZM0.565965 9.38915L1.25421 11.9366L3.80165 11.2483L7.70007 4.46361L4.46439 2.60442L0.565965 9.38915Z" fill="white"/>
                                                                </svg>
                                                            </div>
                                                        </Link>

                                                        <DelBlogButton refetchProfile={refetchProfile} blogID={(activity as Blog).blog_id} refetchBlog={fetchAll}></DelBlogButton>
                                                        
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                    
                                )
                            
                            case "Comments":
                                return (
                                    <div key={(activity as Comment).comment_id} className="flex relative gap-[1rem] w-[40rem] p-[0.5rem_1rem_0_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                        <div className="w-[5rem] h-[4rem] shrink-0 rounded-[.3rem] overflow-hidden">
                                            <Link href={`/blogs/blog/${(activity as Comment).blog}`}>
                                                <img className="w-full h-full object-cover object-center" src={(activity as Comment).blog_thumbnail}/>
                                            </Link>
                                        </div>
                                        <div className="flex flex-col py-[0.3rem]">
                                            <Link href={`/blogs/blog/${(activity as Comment).blog}`}>
                                                <p className="font-inter_bold text-[14px] mt-[-0.4rem]">{(activity as Comment).blog_title}</p>
                                                <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-fit max-h-[3.8rem] text-justify">{(activity as Comment).content}</p>
                                            </Link>
                                            
                                            <div className=" flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px] mt-[0.2rem]">
                                                <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={(activity as Comment).upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={(activity as Comment).upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                <p className="ml-[-0.5rem]">{(activity as Comment).upvote_count}</p>

                                                <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                </svg>
                                                <p className="ml-[-0.5rem]">{(activity as Comment).comment_count}</p>
                                                <p>{new Date((activity as Comment).created_at).toLocaleDateString()}</p>
                                                {isUserProfile && (
                                                    <div className="flex gap-[0.7rem] absolute top-0 right-2">
                                                        <UserCommentButton commentID={(activity as Comment).comment_id} refetchComments={fetchAll} refetchProfile={refetchProfile}></UserCommentButton>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                )
                            
                            case "Saved":
                                return (
                                    <Link key={(activity as Saved).blog.blog_id} href={`/blogs/blog/${(activity as Saved).blog.blog_id}`}>
                                        <div className="flex relative gap-[1rem] w-[40rem] p-[0.5rem_1rem_0.5rem_0.75rem] hover:cursor-pointer hover:outline-[.1rem] hover:outline-solid hover:outline-[#5b5b5b]">
                                                {(activity as Saved).blog.thumbnail ? (
                                                    <div className="w-[7.5rem] h-[6rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                                        <img className="w-full h-full object-cover object-center block" src={(activity as Saved).blog.thumbnail}/>
                                                    </div>
                                                ) : (
                                                    <div className="w-[7.5rem] h-[6rem] rounded-[.6rem] overflow-hidden shrink-0 shadow-[0_0_1rem_rgba(0,0,0,0.5)] flex items-center justify-center">
                                                        <svg width="159" height="192" viewBox="0 0 159 192" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <rect x="0.5" y="1" width="158" height="190.5" rx="9.5" fill="#DDDDDD" stroke="white"/>
                                                            <path d="M92.9011 87.8219C92.9011 87.8219 95.262 78.0728 92.9011 74.7675C90.5401 71.4678 89.6013 69.268 84.4101 67.6931C79.2189 66.1182 81.1104 66.4321 77.3357 66.5932C73.561 66.7543 70.4141 68.7958 70.4141 69.8985C70.4141 69.8985 68.0532 70.054 67.1144 70.9984C66.17 71.9427 64.5979 76.3424 64.5979 77.4423C64.5979 78.5422 65.384 85.9415 66.17 87.5109L65.234 87.8275C64.4452 96.9462 68.3726 98.0488 68.3726 98.0488C69.7891 106.543 71.2057 102.926 71.2057 105.126C71.2057 107.326 69.7891 106.543 69.7891 106.543C69.7891 106.543 68.5337 110.001 65.3895 111.259C62.2453 112.517 44.7913 119.275 43.372 120.691C41.9499 122.108 42.111 128.713 42.111 128.713H116.957C116.957 128.713 117.124 122.111 115.702 120.691C114.285 119.275 96.8285 112.514 93.6843 111.259C90.5401 110.001 89.2847 106.543 89.2847 106.543C89.2847 106.543 87.8681 107.326 87.8681 105.126C87.8681 102.926 89.2847 106.543 90.7012 98.0488C90.7012 98.0488 94.6259 96.9462 93.8399 87.8275H92.8955L92.9011 87.8219Z" fill="#A2A2A2"/>
                                                        </svg>
                                                    </div>
                                                )}
                                            <div className="flex flex-col py-[0.3rem]">
                                                <p className="font-inter_bold text-[16px] mt-[-0.4rem]">{(activity as Saved).blog.title}</p>
                                                <p className="w-full font-inter_light text-[14px] text-[#a2a2a2] overflow-hidden h-[2.5rem] text-justify">{(activity as Saved).blog.brief_desc ?? ""}</p>
                                                
                                                <div className=" flex gap-[0.6rem] items-center font-inter_light text-[#a2a2a2] text-[14px] mt-[1rem]">
                                                    <svg width="0.8125rem" height="0.68rem" viewBox="0 0 13 11" fill={(activity as Saved).blog.upvote_status ? "#a2a2a2" : "none"} xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.12927 0.714355C5.49997 0.714355 0.375 7.38939 0.375 7.99621C0.375 8.60303 2.26289 10.4235 2.89218 10.4235C3.52148 10.4235 5.49997 6.10832 6.12927 6.10832C6.75856 6.10832 8.91615 10.4235 9.54544 10.4235C10.1747 10.4235 12.0626 8.60303 12.0626 7.99621C12.0626 7.38939 6.75856 0.714355 6.12927 0.714355Z" stroke="#A2A2A2" strokeWidth={(activity as Saved).blog.upvote_status ? "0" : "1.1"} strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                    <p className="ml-[-0.5rem]">{(activity as Saved).blog.upvote_count}</p>

                                                    <svg width="1rem" height="0.9rem" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M4.65013 13.0498C3.20148 13.4958 2.40918 13.486 1.03285 13.3158C2.30918 12.786 2.52276 12.5218 2.96636 12.1038C3.40996 11.6858 3.636 11.1038 3.54437 10.4598C1.73808 9.72383 0.726562 7.84783 0.726562 6.05583C0.726562 3.30383 3.67474 0.97583 7.46795 0.97583C11.2612 0.97583 14.1093 3.30383 14.1093 6.05583C14.1093 8.87183 11.2973 11.2358 7.46795 11.2358H7.21506C6.63705 11.8438 6.09879 12.6038 4.65013 13.0498ZM7.46795 2.01583C4.07212 2.01583 1.84908 3.65583 1.84908 6.05583C1.84908 8.10383 3.45798 9.46383 4.65013 9.87983L4.90301 9.97583L4.86689 10.2318C4.79464 10.7438 4.50918 11.986 3.46951 12.6758C5.16166 12.5478 6.24805 10.8038 6.64543 10.3558L6.75381 10.2278H7.36795C12.2449 10.2278 13.0868 7.23983 13.0868 6.08783C13.0868 3.65583 10.8638 2.01583 7.46795 2.01583Z" fill="#A2A2A2"/>
                                                    </svg>
                                                    <p className="ml-[-0.5rem]">{(activity as Saved).blog.comment_count}</p>
                                                    <p>{new Date((activity as Saved).saved_at).toLocaleDateString()}</p>
                                                </div>
                                            </div>

                                        </div>
                                    </Link>
                                )
                        
                            default:
                                break;
                        }
                    })
                ) : (
                    <div className="text-center py-12 text-gray-400">
                        <p>No content available for this section yet.</p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="flex justify-center gap-2 mt-4">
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
        </>
    )
}