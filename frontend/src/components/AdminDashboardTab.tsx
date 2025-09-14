"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DeleteUser from "./DeleteUser";
import { useNotification } from "@/context/NotificationContext";
import InspectBar from "./InspectBar";
import SetStatusUserButton from "./UserStatusButton";
import { useUser } from "@/context/UserContext";
import AddEditMovieButton from "./AddEditMovie";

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
    downvote_count: number;
    related_blog: number[];
    tags: Tag[];
    thumbnail: string;
};

type Review = {
    review_id: number;
    movie_id: number;
    movie_title: string;
    user: string;
    title: string;
    content: string;
    rating_value: number;
    created_at: string;

    poster_path: string;
    user_avt: string;
}

interface Profile {
    id: number;
    username: string;
    email: string;
    role: string;
    review_count: number;
    avatar: string;
    date_joined: string;
    is_active: boolean;
}

type Genre = {
    genre_id: number;
    name: string;
}

type Movie = {
    movie_id: number;
    title: string;
    poster_path: string;
    release_date: string;
    review_count: number;
    genres: Genre[];
};

interface ContentMap {
    Users: Profile[],
    Movies: Movie[],
    UserReviews: Review[],
    Activities: [],
}

export default function AdminDashboardTab() {
    
    // const [activities, setActivities] = useState([]);
    const [users, setUsers] = useState<Profile[]>([]);
    const [movies, setMovies] = useState<Movie[]>([]);
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);
    
    const contentData: ContentMap = {
        Users: users,
        Movies: movies,
        UserReviews: reviews,
        Activities: [],
    }

    const { addNotification }  = useNotification();

    const { user } = useUser();

    const allTabs = {
        Users: "Manage User",
        Movies: "Manage Movie",
        UserReviews: "User Review Verify",
        Activities: "Activities",
    };

    const tabs = user?.role === "admin"
                ? allTabs
                : Object.fromEntries(
                    Object.entries(allTabs).filter(([key]) => !["Users", "Movies", "Activities"].includes(key))
                );

    const [activeTab, setActiveTab] = useState<keyof ContentMap>(Object.keys(tabs)[0] as keyof ContentMap);

    async function ChangeUserRole(userID: number| string, role: string) {
        const res = await fetch(`/api/admin/users/${userID}`, {
            method: "PATCH",
            body: JSON.stringify({"role": role}),
            credentials: "include",
            headers: { "Content-Type": "application/json" },
        });

        if (res.ok) {
            setUsers(prevUsers => 
                prevUsers.map(u => 
                    u.id === userID ? {...u, role: role} : u
                )
            );
            addNotification("Update User Role Successfully", "success");
        }
        else {
            addNotification("Update User Role Unsuccessfully", "error");
        }
    }

    async function fetchMovies() {
        const res = await fetch(`/api/movies/movie/getall`, {
            method: 'GET',
            credentials: 'include',
        });

        if (res.ok) {
            const data = await res.json();
            setMovies(data.message.results);
        }
        else {
            addNotification("Error Loading Movies", "error");
        }
    }
    
    async function fetchUsers() {
        const res = await fetch(`/api/admin/users/get`, {
            method: 'GET',
            credentials: 'include',
        });

        
        if (res.ok) {
            const data = await res.json();
    
            setUsers(data.message.results);
        }
        else {
            addNotification("Error Loading Users", "error");
            // setUsers(prev => [...prev, Usertemp]);
        }
    }

    async function fetchPendingReviews() {
        const res = await fetch(`/api/admin/review/get`, {
            method: 'GET',
            credentials: 'include',
        });

        
        if (res.ok) {
            const data = await res.json();
    
            setReviews(data.message);
        }
        else {
            addNotification("Error Loading Reviews", "error");
            // setReviews(prev => [...prev, Usertemp]);
        }
    }

    useEffect(() => {

        if (user?.role && user.role === "admin") {
            fetchUsers();
            fetchMovies();
        }
        fetchPendingReviews();
        // fetchMovies();
    }, [user?.role]);

    const [userSearchTerm, setUserSearchTerm] = useState("");
    const [movieSearchTerm, setMovieSearchTerm] = useState("");
    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const subpage = contentData[activeTab] ?? [];

    const filterUser = activeTab === "Users" ? subpage.filter((user): user is Profile => "username" in user && user.username.toLowerCase().includes(userSearchTerm.toLowerCase())) : subpage;
    const filterMovie = activeTab === "Movies" ? subpage.filter((movie): movie is Movie => "title" in movie && movie.title.toLowerCase().includes(movieSearchTerm.toLowerCase())) : subpage;
 
    
    // Pagination logic
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = activeTab === "Users" ? filterUser.slice(startIndex, endIndex) : activeTab === "Movies" ? filterMovie.slice(startIndex, endIndex) : subpage.slice(startIndex, endIndex);
    
    const totalPages = Math.ceil(subpage.length / itemsPerPage);
    
    useEffect(() => {
        setUserSearchTerm("");
        setCurrentPage(1); // reset when tab changes
    }, [activeTab]);

    return (
        <>
            <div className="bottom">
                <div className="flex justify-center gap-[2rem] w-screen bg-[#656565a0]">
                    {(Object.entries(tabs) as [keyof ContentMap, string][]).map(([key, label]) => (
                        activeTab === key ? (
                            <button key={key} onClick={() => setActiveTab(key)} className="font-inter_bold text-[16px] w-[12rem] justify-center flex rounded-[0.75rem_0.75rem_0_0] p-[0.35rem_0] text-[#a2a2a2] cursor-default text-white bg-[#212121]">
                                <p className="relative after:w-full after:h-[.15rem] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[.1rem] after:rounded-[10rem] after:bg-[#ff7104] after:transition-[width_200ms_ease-in-out]">
                                    {label}
                                </p>
                            </button>
                        ) : (
                            <button key={key} onClick={() => setActiveTab(key)} className="group font-inter_bold text-[16px] w-[12rem] justify-center flex rounded-[0.75rem_0.75rem_0_0] p-[0.35rem_0] text-[#a2a2a2] cursor-pointer">
                                <p className="relative group-hover:after:w-full after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[.1rem] after:rounded-[10rem] after:bg-[#ff7104] after:transition-[width_200ms_ease-in-out]">
                                    {label}
                                </p>
                            </button>
                        )
                    ))}
                </div>

                <div>
                    { activeTab === "Users" && (
                        <div className="w-screen bg-[#212121] h-fit relative min-h-[30rem] flex justify-center">
                            <div className="mt-[1rem] flex flex-col gap-[1rem]">
                                <p className="font-inter_bold text-[25px]">
                                    User management
                                </p>
                                <div className="w-fit h-[1.875rem] rounded-[10rem] bg-[#00000020] flex justify-start items-center p-[0_1rem_0_0.75rem] gap-[.5rem] mr-auto" style={{border: `0.1rem solid #5b5b5b`}}>
                                    <svg width="0.75rem" height="0.75rem" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                                        <path d="M4.33333 8.66667C3.12222 8.66667 2.09733 8.24711 1.25867 7.408C0.42 6.56889 0.000444797 5.544 3.52734e-07 4.33333C-0.000444092 3.12267 0.419111 2.09778 1.25867 1.25867C2.09822 0.419556 3.12311 0 4.33333 0C5.54356 0 6.56867 0.419556 7.40867 1.25867C8.24867 2.09778 8.668 3.12267 8.66667 4.33333C8.66667 4.82222 8.58889 5.28333 8.43333 5.71667C8.27778 6.15 8.06667 6.53333 7.8 6.86667L11.5333 10.6C11.6556 10.7222 11.7167 10.8778 11.7167 11.0667C11.7167 11.2556 11.6556 11.4111 11.5333 11.5333C11.4111 11.6556 11.2556 11.7167 11.0667 11.7167C10.8778 11.7167 10.7222 11.6556 10.6 11.5333L6.86667 7.8C6.53333 8.06667 6.15 8.27778 5.71667 8.43333C5.28333 8.58889 4.82222 8.66667 4.33333 8.66667ZM4.33333 7.33333C5.16667 7.33333 5.87511 7.04178 6.45867 6.45867C7.04222 5.87556 7.33378 5.16711 7.33333 4.33333C7.33289 3.49956 7.04133 2.79133 6.45867 2.20867C5.876 1.626 5.16756 1.33422 4.33333 1.33333C3.49911 1.33244 2.79089 1.62422 2.20867 2.20867C1.62644 2.79311 1.33467 3.50133 1.33333 4.33333C1.332 5.16533 1.62378 5.87378 2.20867 6.45867C2.79356 7.04356 3.50178 7.33511 4.33333 7.33333Z" fill="#DDDDDD" fillOpacity="0.866667"/>
                                    </svg>
                                    <input onChange={(e) => {
                                        setUserSearchTerm(e.target.value);
                                        setCurrentPage(1);
                                    }} className="w-[8rem] font-inter text-[14px] mb-[.15rem] focus:w-[14rem] focus:outline-none" style={{transition: `width 150ms ease-in-out`}} placeholder="Search username"/>
                                </div>

                                <table className="w-[79rem]">
                                    <thead className="h-[2rem]" style={{borderTop: `1px solid #4b4b4b`, borderBottom: `1px solid #4b4b4b`}}>
                                        <tr>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] text-start pl-[3.5rem]" scope="col">User</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2]" scope="col">Role</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2]" scope="col">Reviews</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2]" scope="col">Status</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2]" scope="col">Date joined</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2]" scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedData.map((user) => (
                                            <tr key={(user as Profile).id} className="border-b-0 border-t-0">
                                                <td className="pl-4 py-2 flex items-center gap-2 p-[0_1rem] h-[4rem] text-left">
                                                    {(user as Profile).avatar ? (
                                                        <img src={(user as Profile).avatar} alt="avatar" className="w-8 h-8 rounded-full"/>
                                                    ) : (
                                                        <img src="images/default_person.webp" alt="avatar" className="w-8 h-8 rounded-full"/>
                                                    )}
                                                    <div>
                                                    <p className="leading-tight">{(user as Profile).username}</p>
                                                    <p className="text-sm text-[#7b7b7b]">{(user as Profile).email}</p>
                                                    </div>
                                                </td>

                                                <td className="p-[0_1rem] h-[4rem] text-center justify-center">
                                                    <select id="role" className=" w-[6.5rem] h-[1.875rem] bg-[#2b2b2b] rounded-[.3rem] p-[0_0.5rem] inline-flex justify-between items-center cursor-pointer" style={{outline: `2px solid #a2a2a2`}} value={(user as Profile).role} onChange={(e) => ChangeUserRole((user as Profile).id, e.target.value)}>
                                                        <option value="user" className="hover:bg-[#a2a2a2]">User</option>
                                                        <option value="moderator" className="hover:bg-[#a2a2a2]">Moderator</option>
                                                        <option value="admin" className="hover:bg-[#a2a2a2]">Admin</option>
                                                    </select>
                                                </td>

                                                <td className="p-[0_1rem] h-[4rem] text-center justify-center">{(user as Profile).review_count}</td>

                                                <td className={`${(user as Profile).is_active ? "text-green-600" : "text-red-600"} p-[0_1rem] h-[4rem] text-center justify-center`}>{(user as Profile).is_active ? "Active" : "Banned"}</td>

                                                <td className="p-[0_1rem] h-[4rem] text-center justify-center">{(user as Profile).date_joined.split('T')[0]}</td>

                                                <td className="p-[0_1rem] h-[4rem] text-center justify-center flex ">
                                                    <SetStatusUserButton userID={(user as Profile).id} username={(user as Profile).username} currentStatus={(user as Profile).is_active} refetchUsers={fetchUsers}></SetStatusUserButton>
                                                    <DeleteUser userID={(user as Profile).id} username={(user as Profile).username} ></DeleteUser>
                                                </td>
                                            </tr>
                                        ))}

                                    </tbody>
                                </table>


                            </div>
                        </div>

                    )}

                    {activeTab === "Movies" && (
                        <div className="w-screen bg-[#212121] h-fit relative min-h-[30rem] flex justify-center">
                            <div className="mt-[1rem] flex flex-col gap-[1rem]">
                                <p className="font-inter_bold text-[25px]">
                                    Movie management
                                </p>
                                <div className="flex gap-2">
                                    <div className="w-fit h-[1.875rem] rounded-[10rem] bg-[#00000020] flex justify-start items-center p-[0_1rem_0_0.75rem] gap-[.5rem]" style={{border: `0.1rem solid #5b5b5b`}}>
                                        <svg width="0.75rem" height="0.75rem" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                                            <path d="M4.33333 8.66667C3.12222 8.66667 2.09733 8.24711 1.25867 7.408C0.42 6.56889 0.000444797 5.544 3.52734e-07 4.33333C-0.000444092 3.12267 0.419111 2.09778 1.25867 1.25867C2.09822 0.419556 3.12311 0 4.33333 0C5.54356 0 6.56867 0.419556 7.40867 1.25867C8.24867 2.09778 8.668 3.12267 8.66667 4.33333C8.66667 4.82222 8.58889 5.28333 8.43333 5.71667C8.27778 6.15 8.06667 6.53333 7.8 6.86667L11.5333 10.6C11.6556 10.7222 11.7167 10.8778 11.7167 11.0667C11.7167 11.2556 11.6556 11.4111 11.5333 11.5333C11.4111 11.6556 11.2556 11.7167 11.0667 11.7167C10.8778 11.7167 10.7222 11.6556 10.6 11.5333L6.86667 7.8C6.53333 8.06667 6.15 8.27778 5.71667 8.43333C5.28333 8.58889 4.82222 8.66667 4.33333 8.66667ZM4.33333 7.33333C5.16667 7.33333 5.87511 7.04178 6.45867 6.45867C7.04222 5.87556 7.33378 5.16711 7.33333 4.33333C7.33289 3.49956 7.04133 2.79133 6.45867 2.20867C5.876 1.626 5.16756 1.33422 4.33333 1.33333C3.49911 1.33244 2.79089 1.62422 2.20867 2.20867C1.62644 2.79311 1.33467 3.50133 1.33333 4.33333C1.332 5.16533 1.62378 5.87378 2.20867 6.45867C2.79356 7.04356 3.50178 7.33511 4.33333 7.33333Z" fill="#DDDDDD" fillOpacity="0.866667"/>
                                        </svg>
                                        <input onChange={(e) => {
                                            setMovieSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }} className="w-[8rem] font-inter text-[14px] mb-[.15rem] focus:w-[14rem] focus:outline-none" style={{transition: `width 150ms ease-in-out`}} placeholder="Search movie"/>
                                    </div>

                                    <AddEditMovieButton movieRefetch={fetchMovies}></AddEditMovieButton>
                                </div>

                                <table className="w-[79rem] font-inter">
                                    <thead className="h-[2rem] border-t-[1px_solid_#4b4b4b] border-b-[1px_solid_#4b4b4b]">
                                        <tr>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[6rem]" scope="col">Poster</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[15rem]" scope="col">Name</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[6rem]" scope="col">Reviews</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[35rem]" scope="col">Genres</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[7rem]" scope="col">Release date</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2]" scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedData.map((movie) => (
                                            <tr key={(movie as Movie).movie_id}>
                                                <td className="text-center p-[0.5rem_0]">
                                                    <div className="inline-flex w-[4rem] h-[6.125rem] rounded-[.3rem] overflow-hidden">
                                                        <img className="w-full h-full object-cover object-center" src={(movie as Movie).poster_path} />
                                                    </div>
                                                </td>

                                                <td className="text-center p-[0.5rem_0]">
                                                    <p>{(movie as Movie).title}</p>
                                                </td>

                                                <td className="text-center p-[0.5rem_0]">{(movie as Movie).review_count}</td>

                                                <td className="text-center relative p-[1rem] after:w-[.1rem] after:h-[84%] after:content-[''] after:absolute after:left-0 after:top-[.6rem] after:rounded-[10rem] after:bg-[#4b4b4b] before:w-[.1rem] before:h-[84%] before:content-[''] before:absolute before:right-0 before:top-[.6rem] before:rounded-[10rem] before:bg-[#4b4b4b]">
                                                    <div className="flex flex-wrap gap-y-[0.5rem] gap-x-[0.5rem]">
                                                        {(movie as Movie).genres.map((genre) => (
                                                            <Link key={genre.genre_id} href={`/movies/tag/${genre.name}`}>
                                                                <div  className="p-[0.1rem_0.75rem] rounded-[10rem] bg-[#dddddd] shrink-0 cursor-pointer hover:brightness-[75%]">
                                                                    <p className="max-w-[31rem] text-black text-[14px] whitespace-nowrap overflow-hidden text-ellipsis">{genre.name}</p>
                                                                </div>
                                                            </Link>

                                                        ))}
                                                    </div>
                                                </td>

                                                <td className="text-center p-[0.5rem_0]">{(movie as Movie).release_date}</td>

                                                <td className="text-center p-[0.5rem_0]">
                                                    <AddEditMovieButton movieID={(movie as Movie).movie_id} movieRefetch={fetchMovies}></AddEditMovieButton>

                                                    <button className="p-[.45rem] bg-[#ffffff30] rounded-[.3rem] m-[0_0.25rem] inline-flex hover:brightness-[75%] hover:cursor-pointer">
                                                        <svg width="1.15rem" height="1.15rem" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M14.603 2.30298V15.5847C14.603 16.059 14.1287 16.5333 13.6544 16.5333H8.9109H4.16744C3.6931 16.5333 3.21875 16.059 3.21875 15.5847V2.30298" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                                                            <path d="M1.32129 2.30298H16.5003" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                                                            <path d="M7.01367 1.35425H10.8084M7.01367 6.0977V12.7385M10.8084 6.0977V12.7385" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}

                                    </tbody>
                                </table>


                            </div>
                        </div>

                    )}

                    {activeTab === "UserReviews" && (
                        <div className="w-screen bg-[#212121] h-fit relative min-h-[30rem] flex justify-center">
                            <div className="mt-[1rem] flex flex-col gap-[1rem]">
                                <p className="font-inter_bold text-[25px]">
                                    User Reviews Verify
                                </p>

                                <table className="w-[79rem]">
                                    <thead className="h-[2rem]">
                                        <tr>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[32rem]" scope="col">Review</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[14rem]" scope="col">Poster</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[8rem]" scope="col">Date submitted</th>
                                            <th className="font-inter text-[14px] text-[#a2a2a2] w-[14rem]" scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedData.map((review) => (
                                            <tr key={(review as Review).review_id}>
                                                <td className="text-center relative justify-center p-[0.4rem_0_0_0]">
                                                    <div className="inline-flex w-[28rem] h-full gap-[.75rem]">
                                                        <div className="w-[7.75rem] h-[6rem] rounded-[.3rem] overflow-hidden shrink-0">
                                                            <img src={(review as Review).poster_path} />
                                                        </div>
                                                        <div className="flex flex-col items-start">
                                                            <p className="font-inter_semi_bold">{(review as Review).title}</p>
                                                            <p className="font-inter text-[14px] text-start overflow-auto max-h-[4rem]">{(review as Review).content}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="text-center relative justify-center p-[0.4rem_0_0_0]">
                                                    <div className="inline-flex gap-[0.3rem] items-center">
                                                        <img src={(review as Review).user_avt ? (review as Review).user_avt : "/images/default_person.webp"} alt="avatar" className="w-8 h-8 rounded-full"/>
                                                        <div className="flex flex-col text-start">
                                                            <p className="leading-tight">{(review as Review).user}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="text-center relative justify-center p-[0.4rem_0_0_0]">{new Date((review as Review).created_at).toLocaleDateString()}</td>

                                                <td className="text-center relative justify-center p-[0.4rem_0_0_0]">
                                                    <div className="flex justify-center items-center">
                                                        <InspectBar reviewID={(review as Review).review_id} refetchReview={fetchPendingReviews}></InspectBar>
                                                    </div>
                                                </td>
                                            </tr>

                                        ))}

                                    </tbody>
                                </table>


                            </div>
                        </div>
                    )}

                    {activeTab === "Activities" && (
                        <div className="w-screen bg-[#212121] h-fit relative min-h-[30rem] flex justify-center">
                            <div className="mt-[1rem] flex flex-col gap-[1rem]">
                                <p className="font-inter_bold text-[25px]">
                                    Trending
                                </p>
                                <table className="w-[79rem]">
                                    <thead className="h-[2rem]">
                                        <tr>
                                            <th className="col_name w-[6rem]" scope="col">Poster</th>
                                            <th className="col_name w-[6rem]" scope="col">Visits</th>
                                            <th className="col_name w-[6rem]" scope="col">Reviews</th>
                                            <th className="col_name w-[6rem]" scope="col">Trending</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div className="poster">
                                                    <img src="images/movie/poster.webp"/>
                                                </div>
                                            </td>

                                            <td>
                                                <p>50</p>
                                            </td>

                                            <td>50</td>

                                            <td>2025-08-15</td>
                                        </tr>

                                    </tbody>
                                </table>


                            </div>
                        </div>

                    )}
                </div>
                
                {totalPages > 1 && (
                    <div className="flex justify-center gap-2 mt-4">
                        {(() => {
                        const pages: (number | string)[] = [];
                        const delta = 2; // how many neighbors to show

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