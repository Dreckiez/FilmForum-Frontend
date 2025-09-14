"use client";

import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import "@uiw/react-markdown-preview/markdown.css";
import Link from "next/link";
import MarkdownPreview from '@uiw/react-markdown-preview'
import BlogUpvoteButton from "@/components/BlogUpvoteButton";
import BlogDownvoteButton from "@/components/BlogDownvoteButton";
import BlogSaveButton from "@/components/BlogSaveButton";
import CommentVoteButton from "@/components/CommentVoteButton";
import { useNotification } from "@/context/NotificationContext";

type Tag = {
    tag_id: number;
    tag_name: string;
}

type Blog = {
    blog_id: number;
    title: string;
    user: string;
    user_avt: string;
    user_id: number;
    brief_desc: string;
    content: string;
    created_at: string;
    upvote_count: number;
    downvote_count: number;
    related_blog: number[];
    tags: Tag[];
    thumbnail: string;
};

type Comment = {
    comment_id: number;
    blog: number;
    user: string;
    user_id: string;
    created_at: string;
    content: string;
    upvote_count: number;
    downvote_count: number;
    user_avt: string;
}

// type blogImage = {
//     blog: number;
//     image: string;
//     caption: string;
// }


export default function BlogPost(){
    const params = useParams();
    const blogID = params.blogID as string;
    const [blog_error, setBlogError] = useState(false);
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loadingBlog, setLoadingBlog] = useState(true);

    const [comments, setComments] = useState<Comment[]>([]);

    const { addNotification } = useNotification();

    const [cmtcontent, setCmtContent] = useState<string>("");

    
    const fetchBlog = async () => {
        try {
            const blog_res = await fetch(`/api/blog/get?blogID=${encodeURIComponent(blogID)}`, {cache: "no-store",
                method: "GET",
                headers: {'Content-Type': 'application/json'}});
                
            if (blog_res.status === 404) notFound();

            if (!blog_res.ok){
                setBlogError(true);
            }
            else {
                const blog_data = await blog_res.json();
                setBlog(blog_data.message);
            }
            setLoadingBlog(false);
            
        } catch (error) {
            setBlogError(true);
            setLoadingBlog(false);
        }
    };

    const fetchComments = async () => {
        try {
            const blog_res = await fetch(`/api/blog/comment/getbyBlog?blogID=${encodeURIComponent(blogID)}`, {cache: "no-store",
                method: "GET",
                headers: {'Content-Type': 'application/json'}});
                
            if (blog_res.status === 404) notFound();

            if (!blog_res.ok){
                setBlogError(true);
            }
            else {
                const blog_data = await blog_res.json();
                setComments(blog_data.message.results);
            }
            
        } catch (error) {
            setBlogError(true);
        }
    };

    async function handlePostComment() {
        setCmtContent("");
        const res = await fetch('/api/blog/comment/post', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({blogID, content: cmtcontent}),
        })

        
        if (res.ok) {
            addNotification("Comment Successfully", "success");
            fetchComments();
        }
        else {
            addNotification("Comment Unsuccessfully", "error");
        }
    }

    useEffect(() => {

        fetchBlog();
        fetchComments();
    }, [blogID])

    return (
        <>  
            {loadingBlog ? (
                <div className="w-[100vw] flex justify-center mt-[5rem] font-inter">
                    <div className="w-[48rem] flex animate-pulse flex-col items-center gap-[0.3rem]">
                        <div className="h-[2rem]">
                        </div>

                        <div>
                            <div className="h-[3rem] rounded-xs w-[50rem] bg-[#3a3a3a] font-inter_bold text-[50px] text-[#FFF1DD] tracking-[5%] leading-[4rem]"></div>
                            <div className="h-[3rem] rounded-xs w-[40rem] bg-[#3a3a3a] font-inter_bold text-[50px] text-[#FFF1DD] tracking-[5%] leading-[4rem]"></div>
                        </div>

                        
                        <div className="flex gap-[0.4rem] mr-auto ml-[1rem] mt-[1rem] items-center">
                            <div className="w-[3rem] h-[3rem] bg-[#3a3a3a] opacity-70 overflow-hidden rounded-full">
                            </div>
                            <div className="flex flex-col h-[3rem] gap-[.5rem]">
                                <div className="h-[1rem] rounded-xs w-[6rem] bg-[#3a3a3a] opacity-70 mt-[.3rem]"></div>
                                <div className="h-[1rem] rounded-xs w-[4rem] bg-[#3a3a3a] opacity-70 text-[#a2a2a2]"></div>
                            </div>
                        </div>

                        <div className="w-[54rem] h-[34rem] bg-[#3a3a3a] opacity-70 overflow-hidden rounded-[0.3rem] my-[1rem]">
                        </div>

                        <div className="mt-[1rem] flex">
                        </div>


                    </div>
                </div>
            ) : (
                blog_error ? (
                    <div className="w-screen h-screen fixed flex justify-center items-center top-0">
                        <div className="w-[79rem] gap-[.4rem] absolute h-fit flex justify-center p-[0_2rem] mt-[3.2rem] mb-[10rem]">
                            <div className="pt-[1.15rem]">
                                <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                </svg>
                            </div>
                            <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Blog</p>
                        </div>
                    </div>
                ) : (
                    blog && (
                        <>
                            <div className="w-[100vw] flex justify-center mt-[5rem] font-inter">
                                <div className="w-[48rem] flex flex-col items-center gap-[0.3rem]">
    
                                    <div className="fixed flex flex-col top-[15rem] right-[9rem] text-[#AAA296] gap-[2rem] items-center">
                                        <div className="flex flex-col gap-[0.5rem] items-center">
                                            <BlogUpvoteButton blogID={blog.blog_id} refetchBlog={fetchBlog}></BlogUpvoteButton>
                                            
                                            <p>{blog.upvote_count - blog.downvote_count}</p>
    
                                            <BlogDownvoteButton blogID={blog.blog_id} refetchBlog={fetchBlog}></BlogDownvoteButton>
                                        </div>
                                        
                                        <BlogSaveButton blogID={blog.blog_id} refetchBlog={fetchBlog}></BlogSaveButton>
    
                                        <svg width="1.25rem" height="1.09rem" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4.79492 10.9119H11.7361M4.79492 5.70605H15.2067M4.79492 8.309H15.2067" stroke="#AAA296" strokeWidth="0.6" strokeLinecap="round"/>
                                            <path d="M10 0.25C15.7355 0.250171 19.6895 3.67665 19.6895 8.27441C19.6894 10.643 18.7091 12.6413 17.0166 14.0518C15.3207 15.4649 12.8961 16.2978 10 16.2979H9.61133C9.55594 16.2979 9.5022 16.3166 9.45898 16.3496L9.41992 16.3867C8.58402 17.3793 6.60174 18.5195 3.94629 18.5195H3.33594L3.70215 18.0312L3.7041 18.0283C4.17853 17.376 4.46632 16.5574 4.63672 15.5918C4.65632 15.48 4.59828 15.3687 4.49512 15.3213C1.82317 14.092 0.309669 11.3046 0.30957 8.27441C0.30957 3.67654 4.26426 0.25 10 0.25ZM10 1.36035C7.3537 1.36035 5.2086 1.99379 3.7207 3.18555C2.22594 4.38296 1.41992 6.12414 1.41992 8.27441C1.41998 10.1062 1.98026 11.4668 2.78809 12.4639C3.59275 13.457 4.63208 14.0763 5.57617 14.4482L5.78516 14.5371L5.75293 14.7959C5.64304 15.6748 5.48107 16.4187 5.16699 17.0469C5.12583 17.1292 5.13351 17.2275 5.18652 17.3027C5.23954 17.3779 5.32956 17.4183 5.4209 17.4072C7.33653 17.175 8.44664 16.1837 9.08594 15.3701L9.08887 15.3652L9.18066 15.2432H10C13.8028 15.2431 15.9656 14.0574 17.1699 12.5684C18.3659 11.0897 18.579 9.35771 18.5791 8.33008C18.5791 6.15295 17.7735 4.39723 16.2783 3.19238C14.7903 1.99348 12.6458 1.36042 10 1.36035Z" fill="#AAA296" stroke="#AAA296" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
    
                                    <div className="h-[2rem]">
                                    </div>
    
                                    <p className="font-inter_bold text-[50px] text-[#FFF1DD] tracking-[5%] leading-[4rem]">{blog.title}</p>
                                    <p className="font-inter_italic text-[20px] text-[#85807A]">{blog.brief_desc}</p>
                                    
                                    <div className="flex gap-[0.4rem] mr-auto ml-[1rem] mt-[1rem] items-center">
                                        <Link href={`/profile/${blog.user_id}`}>
                                            <div className="w-[3rem] h-[3rem] overflow-hidden rounded-[10rem]">
                                                <img className="w-[100%] h-[100%] object-cover object-center" src={blog.user_avt ? blog.user_avt : "/images/default_person.webp"}/>
                                            </div>
                                        </Link>
                                        <div className="flex flex-col">
                                            <Link href={`/profile/${blog.user_id}`}>
                                                <p className="font-inter_semi_bold text-[20px]">{blog.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                            </Link>
                                            <p className="text-[#a2a2a2]">{new Date(blog.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
    
                                    <div className="w-[54rem] h-[34rem] overflow-hidden rounded-[0.3rem] my-[1rem]">
                                        <img className="w-[100%] h-[100%] object-cover object-center" src={blog.thumbnail} />
                                    </div>
    
                                    <div className="mt-[1rem] flex">
                                        <MarkdownPreview source={blog.content} className="tracking-[6%] leading-[2.5rem]" style={{ 
                                            backgroundColor: 'transparent', // Remove black background
                                            padding: '1rem',
                                            color: '#D2D2D2',
                                            fontSize: '22px',
                                        }}
                                        // className={blogstyles.blogpreview}
                                        wrapperElement={{
                                            "data-color-mode": "dark"
                                        }}
                                        ></MarkdownPreview>
                                    </div>
                                    
                                    
                                    <div className="flex flex-col w-full">
    
                                        <div className="flex justify-between px-[4rem] border border-[1px] border-[#3b3b3b] py-[1.75rem] rounded-t-[0.5rem]">
                                            <div className="flex relative w-[37rem]">
                                                <input value={cmtcontent} onKeyDown={(e) => {
                                                    if (e.key === "Enter" && cmtcontent.trim() !== "") {
                                                        handlePostComment();
                                                    }
                                                }} onChange={(e) => setCmtContent(e.target.value)} type="text" className="peer focus:outline-none w-full" placeholder="Share your thoughts"/>
                                                <svg width="1.25rem" height="1.1rem" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg" className="hidden peer-placeholder-shown:block absolute left-[10rem] top-[0.2rem]">
                                                    <path d="M2.99993 13.5317C3.74791 13.5317 4.46289 13.7563 5.01387 14.1677C5.56586 14.5781 5.99985 15.221 5.99985 16.0159C5.99985 16.8108 5.56586 17.4537 5.01387 17.8641C4.46389 18.2754 3.74791 18.5 2.99993 18.5C2.25194 18.5 1.53696 18.2754 0.985975 17.8641C0.433989 17.4547 0 16.8108 0 16.0159C0 15.221 0.433989 14.5781 0.985975 14.1677C1.53596 13.7553 2.25194 13.5317 2.99993 13.5317ZM10.9227 0.500001C12.4097 0.500001 13.7257 1.22239 14.5356 2.33229C15.4614 2.1202 16.431 2.20724 17.3035 2.58075C18.176 2.95425 18.9057 3.59472 19.3865 4.40891C19.8672 5.22311 20.0739 6.16852 19.9764 7.10754C19.879 8.04655 19.4824 8.93014 18.8445 9.62967C18.8262 10.3609 18.6261 11.0763 18.262 11.7121C17.8979 12.3479 17.3812 12.8843 16.7579 13.2734C16.1346 13.6626 15.424 13.8925 14.6896 13.9426C13.9552 13.9927 13.2197 13.8614 12.5487 13.5606C12.0134 13.9842 11.3873 14.2798 10.7187 14.4245C10.0502 14.5692 9.35705 14.5592 8.69298 14.3953C8.02891 14.2313 7.41169 13.9178 6.88904 13.4789C6.36639 13.0401 5.95233 12.4877 5.67886 11.8644C4.79673 11.4827 4.06238 10.8279 3.58534 9.99769C3.10829 9.16744 2.91409 8.20621 3.03172 7.25734C3.14934 6.30847 3.57247 5.42279 4.23801 4.73239C4.90356 4.04199 5.77586 3.58386 6.72483 3.4263C7.0365 2.5688 7.60674 1.82768 8.35781 1.30399C9.10887 0.780309 10.0042 0.499552 10.9217 0.500001H10.9227Z" 
                                                    className="fill-[#a2a2a2]"/>
                                                </svg>
                                            </div>
    
                                            <button onClick={() => {
                                                handlePostComment();
                                            }} className="cursor-pointer">
                                                <svg width="1.25rem" height="1.05rem" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M1.603 16.9054C1.22006 17.0571 0.856917 17.0264 0.513586 16.8132C0.170255 16.6 -0.000939342 16.2901 3.87624e-06 15.8833V10.3793L8.27108 8.4999L3.87624e-06 6.62054V1.1165C3.87624e-06 0.708788 0.171669 0.39882 0.515001 0.186589C0.858332 -0.0256424 1.22147 -0.0568253 1.60442 0.0930395L19.3067 7.44992C19.7689 7.65935 20 8.01121 20 8.50548C20 8.99883 19.7689 9.34696 19.3067 9.54988L1.603 16.9054Z" fill="white"/>
                                                </svg>
                                            </button>
                                        </div>
    
                                        <div className="flex flex-col  px-[4rem] border border-[1px] border-[#3b3b3b] py-[1.75rem] rounded-b-[0.5rem]">
                                            {comments.map((comment) => (
                                                <div key={comment.comment_id} className="flex flex-col gap-[0.3rem] px-[rem]">
                                                    <div className="flex gap-[0.4rem] mr-auto mt-[1rem] items-center">
                                                        <Link href={`/profile/${comment.user_id}`} className="flex gap-[0.4rem] items-center cursor-pointer">
                                                            <div className="w-[2rem] h-[2rem] overflow-hidden rounded-[10rem]">
                                                                <img className="w-[100%] h-[100%] object-cover object-center" src={comment.user_avt ? comment.user_avt : "/images/default_person.webp"} />
                                                            </div>
                                                            <p className="font-inter_semi_bold text-[16px]">{comment.user.trim().match(/^([^\s]+)\s+\((user|moderator|admin)\)$/i)?.[1] || "Anonymous"}</p>
                                                        </Link>
                                                        <p className="text-[#a2a2a2] text-[14px]">{new Date(comment.created_at).toLocaleDateString()}</p>
                                                    </div>
                                                    <p className="ml-[2.4rem]">{comment.content}</p>
                                                    
                                                    <div className="flex ml-auto text-[#AAA296] gap-[2rem] items-center">
                                                        <CommentVoteButton blogID={Number(blogID)} commentID={comment.comment_id}></CommentVoteButton>
                                                    </div>
                                                
                                                </div>
                                            ))}
                                        </div>
                                    </div>
    
    
    
                                </div>
                            </div>
    
                        </>
                    )
                )

            )}
        </>
    )
}