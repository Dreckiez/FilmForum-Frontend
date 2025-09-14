"use client";

import stylesm from '@/styles/SearchMovie.module.css';
import stylesp from "@/styles/SearchPeople.module.css";
import stylesb from "@/styles/SearchBlog.module.css";


import TopFilter from "@/components/TopFilter";
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { notFound } from 'next/navigation';
import Link from 'next/link';
// import BottomFilter from '@/components/BottomFilter';


type Movie = {
    id: number;
    title: string;
    release_date: string;
    overview: string;
    poster_path: string;
    average_rating: number;
    genres: [];
};

type People = {
    id: number;
    type: string;
    name: string;
    known_for: string;
    img_path: string;
};

type Blog = {
    id: number;
    title: string;
    brief_desc: string;
    tags: [],
    thumbnail: string;
    user: string;
    user_avt: string;
    user_id: number;
}

export default function SearchMovie(){
    const searchParams = useSearchParams();
    const searchinput = searchParams.get("search");

    const [searchtype, setSearchType] = useState<string>("Movies");

    const [searchMovie, setSearchMovie] = useState<Movie[]>([]);
    const [movie_error, setMovieError] = useState(false);
    const [searchPeople, setSearchPeople] = useState<People[]>([]);
    const [people_error, setPeopleError] = useState(false);
    const [searchBlog, setSearchBlog] = useState<Blog[]>([]);
    const [blog_error, setBlogError] = useState(false);

    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchSearchMovies = async () => {
            try {
                const movie_res = await fetch(`/api/search/movie?query=${searchinput}`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (movie_res.status === 404) notFound();
    
                if (!movie_res.ok){
                    setMovieError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setSearchMovie(movie_data.message.results);
                }
            } catch (error) {
                setMovieError(true);
            }
        }

        const fetchSearchPeople = async () => {
            try {
                const movie_res = await fetch(`/api/search/people?query=${searchinput}`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (movie_res.status === 404) notFound();
    
                if (!movie_res.ok){
                    setPeopleError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setSearchPeople(movie_data.message.results);
                }
            } catch (error) {
                setPeopleError(true);
            }
        }

        const fetchSearchBlog = async () => {
            try {
                const movie_res = await fetch(`/api/search/blog?query=${searchinput}`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (movie_res.status === 404) notFound();
    
                if (!movie_res.ok){
                    setBlogError(true);
                }
                else {
                    const movie_data = await movie_res.json();
                    setSearchBlog(movie_data.message.results);
                }
                setLoading(false);
            } catch (error) {
                setBlogError(true);
                setLoading(false);
            }
        }

        fetchSearchMovies();
        fetchSearchPeople();
        fetchSearchBlog();
    }, [searchinput]);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    
    useEffect(() => {
        setCurrentPage(1); // reset when tab changes
    }, [searchtype]);

    const subpage = searchtype === "Movies" ? searchMovie : searchtype === "People" ? searchPeople : searchtype === "Blog" ? searchBlog : [];

    // Pagination logic
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = subpage.slice(startIndex, endIndex);

    const totalPages = Math.ceil(subpage.length / itemsPerPage);

    return(
        <>
            <div className="w-screen flex justify-center">
                <div className="w-[79rem] h-fit flex flex-col gap-[1rem] items-center mt-[5rem]">
                    {/* Search result */}
                    <p className="font-inter_semi_bold text-[30px] w-[30rem] text-center">Search result for "<span className="font-inter_italic">{searchinput}</span>"</p>

                    {/* Filter and list */}
                    <div className="flex justify-between w-full items-start">
                        
                        {/* Filter */}
                        <div className="flex flex-col gap-[2rem]">
                            <TopFilter setSearchType={setSearchType} moviecount={searchMovie.length} peoplecount={searchPeople.length} blogcount={searchBlog.length} />
                            {/* <BottomFilter /> */}
                        </div>

                        {loading ? (
                            <div id={stylesm.movie_list} className='flex items-center'>
                                {Array.from({ length: 5 }, (_, index) => (
                                    <div key={index} className="animate-pulse w-[48rem] h-[7rem] rounded-lg flex gap-[.75rem] p-[2rem_1rem] bg-[#303030ff]">
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <>
                                {searchtype === "Movies" && (
                                    movie_error ? (
                                        <div className='w-[51.125rem] h-fit p-[1rem_0] flex flex-col gap-[1rem] overflow-hidden'>
                                            <div className="flex flex-col items-start">
                                                <div className="flex gap-[0.5rem] items-center">
                                                    <p className="text-[72px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Error Searching</p>
                                                    <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                        <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                    </svg>
                                                </div>
                                                <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like there's an error while searching</p>
                                            
                                            </div>
        
                                        </div>
                                    ) : (
                                        <div id={stylesm.movie_list}>
                                            {searchMovie.length <= 0 ? (
                                                <div className='w-[51.125rem] h-fit p-[1rem_0] flex flex-col gap-[1rem] overflow-hidden'>
                                                    <div className="flex flex-col items-center justify-center">
                                                        <div className="flex gap-[0.5rem] items-center">
                                                            <p className="text-[56px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Movie not found</p>
                                                            <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                                <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                            </svg>
                                                        </div>
                                                        <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like the movie is removed from the website</p>
                                                    
                                                    </div>
        
                                                </div>
                                            ) : (
                                                paginatedData.map((movie) => (
                                                    <div key={(movie as Movie).id} className={stylesm.movie_element}>
                                                        {/* Poster */}
                                                        <Link href={`/movies/movie/${(movie as Movie).id}`}>
                                                            <div className={stylesm.pic}>
                                                                <img className="w-[100%] h-[100%] object-cover object-center" src={(movie as Movie).poster_path} ></img>
                                                            </div>
                                                        </Link>
                                                        <div className="flex flex-col">
                                                            <Link href={`/movies/movie/${(movie as Movie).id}`}>
                                                                <p className={stylesm.name}>{(movie as Movie).title} <span className="font-inter_light text-[#5b5b5b]">({(movie as Movie).release_date?.split("-")[0]})</span></p>
                                                            </Link>
                                                            {/* Rating */}
                                                            <div className="flex items-center gap-[0.2rem]">
                                                                <svg width="1.1rem" height="1.1rem" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M7.75365 1.31415L6.04416 4.83285C5.86475 5.20213 5.50902 5.45405 5.10113 5.5007L1.51455 5.91083C0.481639 6.02894 0.0773979 7.3152 0.857043 8.00296L3.69 10.502C4.01581 10.7894 4.16082 11.2305 4.06913 11.6552L3.21513 15.6102C3.00121 16.601 4.03592 17.3943 4.93717 16.9305L8.28394 15.2083C8.62851 15.031 9.0375 15.031 9.38208 15.2083L12.7288 16.9305C13.6301 17.3943 14.6648 16.601 14.4509 15.6102L13.5969 11.6552C13.5052 11.2305 13.6502 10.7894 13.976 10.502L16.809 8.00296C17.5886 7.3152 17.1844 6.02894 16.1515 5.91083L12.5649 5.5007C12.157 5.45405 11.8013 5.20213 11.6219 4.83285L9.91237 1.31415C9.47472 0.413333 8.19129 0.413336 7.75365 1.31415Z" fill="#FEEC30"/>
                                                                </svg>
                                                                <p>{(movie as Movie).average_rating}</p>
                                                            </div>
                                                            {/* Overview */}
                                                            <p className={stylesm.overview}>{(movie as Movie).overview}</p>
                                                            <div className="flex gap-[0.3rem]">
                                                                {(movie as Movie).genres.map((genre, index) => (
                                                                    <Link key={index} href={`/movies/tag/${genre}`}>
                                                                        <div className={stylesm.movie_tag_element}>
                                                                            {genre}
                                                                        </div>
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                
                                                ))
                                            )}
                                        </div>
                                    )
        
                                )}
        
        
                                {searchtype === "People" && (
                                    people_error ? (
                                        <div className='w-[51.125rem] h-fit p-[1rem_0] flex flex-col gap-[1rem] overflow-hidden'>
                                            <div className="flex flex-col items-start">
                                                <div className="flex gap-[0.5rem] items-center">
                                                    <p className="text-[72px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Error Searching</p>
                                                    <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                        <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                    </svg>
                                                </div>
                                                <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like there's an error while searching</p>
                                            
                                            </div>
        
                                        </div>
                                    ) : (
                                        <div id={stylesp.actor_list}>
                                            {searchPeople.length <= 0 ? (
                                                    <div className='w-[51.125rem] h-fit p-[1rem_0] flex flex-col gap-[1rem] overflow-hidden'>
                                                        <div className="flex flex-col items-center justify-center">
                                                            <div className="flex gap-[0.5rem] items-center">
                                                                <p className="text-[56px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Actor/Actress not found</p>
                                                                <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                                    <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                                </svg>
                                                            </div>
                                                            <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like the Actor/Actress is removed from the website</p>
                                                        
                                                        </div>
            
                                                    </div>
                                            ) : (
                                                paginatedData.map((people) => (
                                                    <div key={(people as People).id} className={stylesp.actor_element}>
                                                        {/* Poster */}
                                                        <Link href={`/movies/${(people as People).type === "actor" ? "actor" : "director"}/${(people as People).id}`}>
                                                            <div className={stylesp.pic}>
                                                                <img className='w-full h-full object-center object-cover block' src={(people as People).img_path ? (people as People).img_path : "/images/default_person.webp"} alt="" />
                                                            </div>
                                                        </Link>
                                                        <div className="flex flex-col py-[0.3rem]">
                                                            {/* Name */}
                                                            <Link href={`/movies/${(people as People).type === "actor" ? "actor" : "director"}/${(people as People).id}`}>
                                                                <p className={stylesp.name}>{(people as People).name}</p>
                                                            </Link>
                                                            {/* Role */}
                                                            <p className={stylesp.role}>{(people as People).type.charAt(0).toUpperCase() + (people as People).type.slice(1)}</p>
                                                            
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    )
                                )}
        
                                {searchtype === "Blog" && (
                                    blog_error ? (
                                        <div className='w-[51.125rem] h-fit p-[1rem_0] flex flex-col gap-[1rem] overflow-hidden'>
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="flex gap-[0.5rem] items-center">
                                                    <p className="text-[56px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Error Searching</p>
                                                    <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                        <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                    </svg>
                                                </div>
                                                <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like there's an error while searching</p>
                                            
                                            </div>
        
                                        </div>
                                    ) : (
                                        <div id={stylesb.blog_list}>
                                            {searchBlog.length <= 0 ? (
                                                <div className='w-[51.125rem] h-fit p-[1rem_0] flex flex-col gap-[1rem] overflow-hidden'>
                                                    <div className="flex flex-col items-center justify-center">
                                                        <div className="flex gap-[0.5rem] items-center">
                                                            <p className="text-[56px] font-inter_bold text-[#a2a2a2] leading-[4rem]">Blog not found</p>
                                                            <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-[1.1]">
                                                                <path d="M23.083 33.8333C23.7205 33.8333 24.2552 33.6173 24.6872 33.1853C25.1192 32.7533 25.3345 32.2193 25.333 31.5833C25.3315 30.9473 25.1155 30.4133 24.685 29.9813C24.2545 29.5493 23.7205 29.3333 23.083 29.3333C22.4455 29.3333 21.9115 29.5493 21.481 29.9813C21.0505 30.4133 20.8345 30.9473 20.833 31.5833C20.8315 32.2193 21.0475 32.7541 21.481 33.1875C21.9145 33.6211 22.4485 33.8363 23.083 33.8333ZM23.083 24.8333C23.7205 24.8333 24.2552 24.6173 24.6872 24.1853C25.1192 23.7533 25.3345 23.2193 25.333 22.5833V13.5833C25.333 12.9458 25.117 12.4118 24.685 11.9813C24.253 11.5508 23.719 11.3348 23.083 11.3333C22.447 11.3318 21.913 11.5478 21.481 11.9813C21.049 12.4148 20.833 12.9488 20.833 13.5833V22.5833C20.833 23.2208 21.049 23.7556 21.481 24.1876C21.913 24.6196 22.447 24.8348 23.083 24.8333ZM23.083 45.0833C19.9705 45.0833 17.0455 44.4923 14.308 43.3103C11.5705 42.1283 9.18926 40.5256 7.16426 38.5021C5.13926 36.4786 3.53651 34.0973 2.35601 31.3583C1.17551 28.6193 0.584511 25.6943 0.583011 22.5833C0.581511 19.4723 1.17251 16.5473 2.35601 13.8083C3.53951 11.0693 5.14226 8.68806 7.16426 6.66456C9.18626 4.64106 11.5675 3.03831 14.308 1.85631C17.0485 0.674313 19.9735 0.083313 23.083 0.083313C26.1925 0.083313 29.1175 0.674313 31.858 1.85631C34.5985 3.03831 36.9797 4.64106 39.0017 6.66456C41.0237 8.68806 42.6272 11.0693 43.8122 13.8083C44.9972 16.5473 45.5875 19.4723 45.583 22.5833C45.5785 25.6943 44.9875 28.6193 43.81 31.3583C42.6325 34.0973 41.0297 36.4786 39.0017 38.5021C36.9737 40.5256 34.5925 42.129 31.858 43.3125C29.1235 44.496 26.1985 45.0863 23.083 45.0833ZM23.083 40.5833C28.108 40.5833 32.3642 38.8396 35.8517 35.3521C39.3392 31.8646 41.083 27.6083 41.083 22.5833C41.083 17.5583 39.3392 13.3021 35.8517 9.81456C32.3642 6.32706 28.108 4.58331 23.083 4.58331C18.058 4.58331 13.8018 6.32706 10.3143 9.81456C6.82676 13.3021 5.08301 17.5583 5.08301 22.5833C5.08301 27.6083 6.82676 31.8646 10.3143 35.3521C13.8018 38.8396 18.058 40.5833 23.083 40.5833Z" fill="#A2A2A2"/>
                                                            </svg>
                                                        </div>
                                                        <p className="text-[26px] font-inter_bold text-[#a2a2a2]">Seems like the Blog is removed from the website</p>
                                                    
                                                    </div>
        
                                                </div>
                                            ) : (
                                                paginatedData.map((blog) => (
                                                    <div key={(blog as Blog).id} className={stylesb.blog_element}>
                                                        {/* Poster */}
                                                        <Link href={`/blogs/blog/${(blog as Blog).id}`}>
                                                            <div className={stylesb.pic}>
                                                                <img src={(blog as Blog).thumbnail} className="flex justify-center items-center h-[8rem]" alt="Blog thumbnail"></img>
                                                            </div>
                                                        </Link>
                                                        <div className="flex flex-col py-[0.3rem]">
                                                            {/* Title */}
                                                            <Link href={`/blogs/blog/${(blog as Blog).id}`}>
                                                                <p className={stylesb.title}>{(blog as Blog).title}</p>
                                                            </Link>
                                                            {/* Role */}
                                                            <p className={stylesb.overview}>{(blog as Blog).brief_desc}</p>
                                                            
                                                            {/* Bottom */}
                                                            <div className="flex gap-[0.4rem] items-center">
                                                                {/* Ava and name */}
                                                                <Link href={`/profile/${(blog as Blog).user_id}`}>
                                                                    <div className={stylesb.ava}>
                                                                        <img src={(blog as Blog).user_avt ?? "/images/default_person.webp"} alt="u"></img>
                                                                    </div>
                                                                </Link>
                                                                <Link href={`/profile/${(blog as Blog).user_id}`}>
                                                                    <p className="font-inter">{(blog as Blog).user}</p>
                                                                </Link>
                                                            </div>
                                                        </div>
            
                                                    </div>
            
                                                ))
                                            )}
                                        </div>
        
                                    )
                                )}
                            </>

                        )}


                    </div>
                    {totalPages > 1 && (
                        <div className="flex justify-center gap-2 mt-4 ml-[28rem]">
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
    );
}