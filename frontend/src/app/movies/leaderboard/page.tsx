"use client";

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "@/styles/Leaderboard.module.css"

type Genre = {
    genre_id: number;
    name: string;
}

type Movie = {
    movie_id: number;
    title: string;
    poster_path: string;
    release_date: string;
    average_rating: number;
    genres: Genre[];
};

export default function MovieLeaderboard(){

    const [movie_error, setMovieError] = useState(false);
    const [movie, setMovie] = useState<Movie[]>([]);
    const [top3movie, setTop3Movie] = useState<Movie[]>([]);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const movie_res = await fetch(`/api/movies/leaderboard`, {cache: "no-store", method: "GET", credentials: "include"});
    
                if (movie_res.status === 404) notFound();
    
                if (!movie_res.ok)
                    setMovieError(true);
                else {
                    const movie_data = await movie_res.json();
                    setMovie(movie_data.message);
                    setTop3Movie([movie_data.message[1], movie_data.message[0], movie_data.message[2]]);
                }
            } catch (error) {
                setMovieError(true);
            }
        }

        fetchMovie();
    }, []);


    return (
        <>
            <div className="flex flex-col items-center">
                <div className="flex justify-center items-center">
                    <div className={`${styles.MovieTopWrapper} w-[79rem] h-[45rem] flex flex-col justify-center items-center gap-[1rem] mt-[1rem]`}>
                        <div className="flex gap-[0.5rem] items-center mr-auto">
                            <svg width="1.9rem" height="1.9rem" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24.8 0.5V4.85001H31C30.9577 8.34995 30.3699 10.8182 29.2366 12.2547L29.0625 12.4625C28.1514 13.4853 26.5962 14.2123 24.3969 14.6435C23.3805 17.7572 20.5474 20.1296 17.0533 20.6792C17.0504 20.7184 17.05 20.7591 17.05 20.8C17.05 24.0033 19.8258 26.6 23.25 26.6V29.5H7.74996V26.6C11.1741 26.6 13.95 24.0033 13.95 20.8L13.9467 20.6792C10.4525 20.1296 7.61954 17.7572 6.60359 14.6432C4.40385 14.2123 2.84847 13.4854 1.93745 12.4625C0.690284 11.0624 0.0444657 8.5249 0 4.85001H6.19999V0.5H24.8ZM15.5 3.39996L13.7082 7.38457L9.30001 7.83119L12.6046 10.7312L11.6684 15L15.5 12.8076L19.3316 15L18.3954 10.737L21.7 7.83697L17.2918 7.39041L15.5 3.39996ZM6.19999 7.74996H3.31386L3.3475 7.95877C3.54628 9.14904 3.8513 9.99355 4.21756 10.4817L4.31898 10.6059C4.60496 10.927 5.14254 11.2294 5.939 11.4834L6.19999 11.5606V7.74996ZM27.6861 7.74996H24.8V11.5606L25.061 11.4834C25.8575 11.2294 26.395 10.927 26.681 10.6059L26.7824 10.4817C27.1487 9.99355 27.4537 9.14904 27.6524 7.95877L27.6861 7.74996Z" 
                                fill="#FF7104"/>
                            </svg>
                            <p className="font-inter_semi_bold text-[25px]">Movie leaderboard</p>
                        </div>
                        <svg width="3.5rem" height="2.68rem" viewBox="0 0 56 43" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-1 mt-[-3rem]">
                            <path opacity="0.25" d="M48.0976 17.5956L44.5632 38.7996C44.4925 39.2226 44.274 39.6067 43.9467 39.8838C43.6194 40.1609 43.2045 40.313 42.7756 40.313H13.2228C12.794 40.313 12.379 40.1609 12.0517 39.8838C11.7245 39.6067 11.506 39.2226 11.4353 38.7996L7.90088 17.5956H7.919C8.68516 17.4676 9.40495 17.1428 10.0079 16.6531L18.9367 27.6255L26.1867 10.9392C26.7559 11.1861 27.3697 11.3136 27.9902 11.3136C28.6106 11.3136 29.2244 11.1861 29.7936 10.9392L37.0617 27.6255L45.986 16.6418C46.589 17.1315 47.3088 17.4563 48.0749 17.5843L48.0976 17.5956Z" fill="#E7AB29"/>
                            <path d="M55.1867 13.1254C55.1876 12.1319 54.9551 11.152 54.5079 10.2647C54.0607 9.37747 53.4114 8.60766 52.6122 8.01732C51.813 7.42698 50.8863 7.03261 49.9068 6.86598C48.9273 6.69936 47.9224 6.76514 46.9729 7.05803C46.0235 7.35092 45.1562 7.86272 44.4408 8.55221C43.7254 9.24169 43.1819 10.0896 42.8542 11.0276C42.5265 11.9655 42.4237 12.9674 42.5541 13.9523C42.6845 14.9373 43.0444 15.8779 43.6048 16.6983L37.5352 24.1749L32.0773 11.6301C33.0728 10.7923 33.7865 9.66874 34.1218 8.41164C34.4572 7.15455 34.3979 5.82474 33.952 4.60248C33.5061 3.38022 32.6951 2.32462 31.6291 1.57876C30.5631 0.832903 29.2935 0.432861 27.9924 0.432861C26.6914 0.432861 25.4218 0.832903 24.3557 1.57876C23.2897 2.32462 22.4788 3.38022 22.0329 4.60248C21.587 5.82474 21.5277 7.15455 21.863 8.41164C22.1983 9.66874 22.9121 10.7923 23.9075 11.6301L18.4632 24.1681L12.3936 16.6915C13.1733 15.5491 13.5582 14.1831 13.4898 12.8016C13.4214 11.4202 12.9033 10.0989 12.0145 9.03915C11.1257 7.97935 9.91493 7.23907 8.5665 6.93106C7.21808 6.62304 5.80594 6.76417 4.54514 7.33295C3.28435 7.90173 2.24399 8.86699 1.58252 10.0817C0.921055 11.2965 0.674721 12.6941 0.881038 14.0618C1.08735 15.4295 1.73502 16.6922 2.72538 17.6578C3.71575 18.6233 4.99455 19.2387 6.36703 19.4103L9.64765 39.0963C9.78869 39.9426 10.2254 40.7115 10.88 41.2662C11.5346 41.8208 12.3648 42.1253 13.2228 42.1254H42.7756C43.6336 42.1253 44.4638 41.8208 45.1184 41.2662C45.7731 40.7115 46.2097 39.9426 46.3508 39.0963L49.6291 19.4193C51.1634 19.2277 52.5748 
                            18.4824 53.5982 17.3234C54.6216 16.1644 55.1865 14.6716 55.1867 13.1254ZM27.9992 4.06294C28.5369 4.06294 29.0626 4.22239 29.5097 4.52113C29.9568 4.81987 30.3052 5.24448 30.511 5.74127C30.7168 6.23805 30.7706 6.7847 30.6657 7.31209C30.5608 7.83947 30.3019 8.32391 29.9217 8.70413C29.5414 9.08436 29.057 9.34329 28.5296 9.4482C28.0022 9.5531 27.4556 9.49926 26.9588 9.29348C26.462 9.08771 26.0374 8.73924 25.7387 8.29214C25.4399 7.84505 25.2805 7.3194 25.2805 6.78169C25.2805 6.06063 25.5669 5.3691 26.0768 4.85924C26.5866 4.34937 27.2782 4.06294 27.9992 4.06294ZM4.43672 13.1254C4.43672 12.5877 4.59617 12.0621 4.89491 11.615C5.19365 11.1679 5.61826 10.8194 6.11505 10.6136C6.61183 10.4079 7.15848 10.354 7.68587 10.4589C8.21325 10.5638 8.69769 10.8228 9.07791 11.203C9.45814 11.5832 9.71707 12.0676 9.82198 12.595C9.92688 13.1224 9.87304 13.6691 9.66726 14.1659C9.46149 14.6626 9.11302 15.0873 8.66592 15.386C8.21883 15.6847 7.69318 15.8442 7.15547 15.8442C6.43441 15.8442 5.74289 15.5577 5.23302 15.0479C4.72316 14.538 4.43672 13.8465 4.43672 13.1254ZM42.7756 38.5004H13.2228L10.0691 19.587L17.5298 28.7583C17.6987 28.9693 17.9128 29.1399 18.1562 29.2575C18.3997 29.3751 18.6664 29.4368 18.9367 29.4379C19.0185 29.4382 19.1003 29.4329 19.1814 29.4221C19.4902 29.3801 19.7829 29.2592 20.0314 29.0711C20.2798 28.883 20.4755 28.634 20.5997 28.3482L27.238 13.0779C27.7435 13.1413 28.2549 13.1413 28.7605 13.0779L35.3987 28.3482C35.5229 28.634 35.7186 28.883 35.9671 29.0711C36.2155 29.2592 36.5083 29.3801 36.817 29.4221C36.8981 29.4329 36.9799 29.4382 37.0617 29.4379C37.3321 29.4368 37.5988 29.3751 37.8422 29.2575C38.0856 29.1399 38.2997 28.9693 38.4687 28.7583L45.9294 19.5779L42.7756 38.5004ZM48.843 15.8442C48.3052 15.8442 47.7796 15.6847 47.3325 15.386C46.8854 15.0873 46.5369 14.6626 46.3312 14.1659C46.1254 13.6691 46.0715 13.1224 46.1765 12.595C46.2814 12.0676 46.5403 11.5832 46.9205 11.203C47.3007 10.8228 47.7852 10.5638 48.3126 10.4589C48.84 10.354 49.3866 10.4079 49.8834 10.6136C50.3802 10.8194 50.8048 11.1679 51.1035 11.615C51.4023 12.0621 51.5617 12.5877 51.5617 13.1254C51.5617 13.8465 51.2753 14.538 50.7654 15.0479C50.2555 15.5577 49.564 15.8442 48.843 15.8442Z" 
                            fill="#E7AB29"/>
                        </svg>
                        <div className="flex w-[55rem] justify-between items-end mr-[1rem]">
                            {top3movie.map((topmovie, index) => (
                                index === 0 ? (
                                    <Link key={topmovie.movie_id} href={`/movies/movie/${topmovie.movie_id}`}>
                                        <div className="flex flex-col items-center gap-[.75rem] mb-[1rem]">
                                            <div className="w-[15.4rem] h-[23.18rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] hover:scale-[1.05] hover:cursor-pointer hover:transition-[scale_150ms_ease-in-out] hover:border-[.3rem] hover:border-[#ff7104]" style={{border: `0.3125rem solid #fff8f8`}} >
                                                <img className="w-[102%] h-[102%] object-center object-cover" src={topmovie.poster_path}/>
                                                <div className="absolute right-[.75rem] top-[.75rem]  rounded-[10rem] w-fit h-fit p-[0_min(0.5rem,8%)_0_min(0.5rem,5%)] flex gap-[.2rem] items-center bg-[#00000070]">
                                                    <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.92121 1.21435L5.36538 4.40791C5.18571 4.77669 4.83012 5.02814 4.42255 5.07462L1.18775 5.4435C0.153846 5.5614 -0.250204 6.84944 0.531108 7.53676L3.08594 9.78425C3.41278 10.0718 3.55828 10.5137 3.46616 10.9392L2.69086 14.5199C2.47643 15.5102 3.51005 16.3041 4.41154 15.8414L7.45213 14.2811C7.79606 14.1047 8.20394 14.1047 8.54787 14.2811L11.5885 15.8414C12.49 16.3041 13.5236 15.5102 13.3091 14.5199L12.5338 10.9392C12.4417 10.5137 12.5872 10.0718 12.9141 9.78425L15.4689 7.53677C16.2502 6.84945 15.8462 5.5614 14.8123 5.4435L11.5775 5.07462C11.1699 5.02814 10.8143 4.77669 10.6346 4.40791L9.07879 1.21435C8.64069 0.315106 7.35931 0.315103 6.92121 1.21435Z" fill="#FEEC30"/>
                                                    </svg>
                                                    <p>{topmovie.average_rating}</p>
                                                </div>
                                            </div>
                                            <img src="/svg/2nd.svg"/>
                                        </div>
                                    </Link>
                                )
                                :
                                index === 1 ?(
                                    <Link key={topmovie.movie_id} href={`/movies/movie/${topmovie.movie_id}`}>
                                        <div className="flex flex-col items-center gap-[.75rem]">
                                            <div className="w-[17.375rem] h-[26.0625rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] hover:scale-[1.05] hover:cursor-pointer hover:transition-[scale_150ms_ease-in-out] hover:border-[.3rem] hover:border-[#ff7104]" style={{border: `0.3125rem solid #f0a80e`}}>
                    
                                                <img className="w-[102%] h-[102%] object-center object-cover" src={topmovie.poster_path}/>
                                                <div className="absolute right-[.75rem] top-[.75rem]  rounded-[10rem] w-fit h-fit p-[0_min(0.5rem,8%)_0_min(0.5rem,5%)] flex gap-[.2rem] items-center bg-[#00000070]">
                                                    <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.92121 1.21435L5.36538 4.40791C5.18571 4.77669 4.83012 5.02814 4.42255 5.07462L1.18775 5.4435C0.153846 5.5614 -0.250204 6.84944 0.531108 7.53676L3.08594 9.78425C3.41278 10.0718 3.55828 10.5137 3.46616 10.9392L2.69086 14.5199C2.47643 15.5102 3.51005 16.3041 4.41154 15.8414L7.45213 14.2811C7.79606 14.1047 8.20394 14.1047 8.54787 14.2811L11.5885 15.8414C12.49 16.3041 13.5236 15.5102 13.3091 14.5199L12.5338 10.9392C12.4417 10.5137 12.5872 10.0718 12.9141 9.78425L15.4689 7.53677C16.2502 6.84945 15.8462 5.5614 14.8123 5.4435L11.5775 5.07462C11.1699 5.02814 10.8143 4.77669 10.6346 4.40791L9.07879 1.21435C8.64069 0.315106 7.35931 0.315103 6.92121 1.21435Z" fill="#FEEC30"/>
                                                    </svg>
                                                    <p>{topmovie.average_rating}</p>
                                                </div>
                                            </div>
                                            <img src="/svg/1st.svg"/>
                                        </div>
                                    </Link>

                                )
                                : (
                                    <Link key={topmovie.movie_id} href={`/movies/movie/${topmovie.movie_id}`}>
                                        <div className="flex flex-col items-center gap-[.75rem] mb-[1rem]">
                                            <div className="w-[14.4375rem] h-[21.6875rem] rounded-[1rem] overflow-hidden relative shrink-0 shadow-[0_0_1.5rem_rgba(0,0,0,0.5)] hover:scale-[1.05] hover:cursor-pointer hover:transition-[scale_150ms_ease-in-out] hover:border-[.3rem] hover:border-[#ff7104]" style={{border: `0.3125rem solid #a05822`}}>
                                                <img className="w-[102%] h-[102%] object-center object-cover" src={topmovie.poster_path}/>
                                                <div className="absolute right-[.75rem] top-[.75rem]  rounded-[10rem] w-fit h-fit p-[0_min(0.5rem,8%)_0_min(0.5rem,5%)] flex gap-[.2rem] items-center bg-[#00000070]">
                                                    <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.92121 1.21435L5.36538 4.40791C5.18571 4.77669 4.83012 5.02814 4.42255 5.07462L1.18775 5.4435C0.153846 5.5614 -0.250204 6.84944 0.531108 7.53676L3.08594 9.78425C3.41278 10.0718 3.55828 10.5137 3.46616 10.9392L2.69086 14.5199C2.47643 15.5102 3.51005 16.3041 4.41154 15.8414L7.45213 14.2811C7.79606 14.1047 8.20394 14.1047 8.54787 14.2811L11.5885 15.8414C12.49 16.3041 13.5236 15.5102 13.3091 14.5199L12.5338 10.9392C12.4417 10.5137 12.5872 10.0718 12.9141 9.78425L15.4689 7.53677C16.2502 6.84945 15.8462 5.5614 14.8123 5.4435L11.5775 5.07462C11.1699 5.02814 10.8143 4.77669 10.6346 4.40791L9.07879 1.21435C8.64069 0.315106 7.35931 0.315103 6.92121 1.21435Z" fill="#FEEC30"/>
                                                    </svg>
                                                    <p>{topmovie.average_rating}</p>
                                                </div>
                                            </div>
                                            <img src="/svg/3rd.svg"/>
                                        </div>
                                    </Link>
                                )
                            ))}
                        </div>
                    </div>
        
                </div>
        
                <div className="w-fit flex flex-col mt-[1rem] gap-[1rem]">
                    {movie.map((movie, index) => (
                        <div key={movie.movie_id}  className="w-[73.3rem] h-[8rem] rounded-[.6rem] flex p-[0.25rem_1.5rem] items-center gap-[1rem] hover:scale-[1.01] hover:cursor-pointer hover:border-[.1rem] hover:border-[#7b7b7b]" style={{border: `0.1rem solid #4b4b4b`}}>
                            <p className="rank">{index + 1}</p>
                            <Link href={`/movies/movie/${movie.movie_id}`}>
                                <div className="w-[4.735rem] h-[6.5rem] rounded-[.5rem] overflow-hidden">
                                    <img src={movie.poster_path} />
                                </div>
                            </Link>
                            <div>
                                <Link href={`/movies/movie/${movie.movie_id}`}>
                                    <p className="font-inter_semi_bold text-[20px]">{movie.title} <span className="font-inter_light text-[#656565]">({movie.release_date.split("-")[0]})</span></p>
                                </Link>
                                <div className="flex gap-[.65rem] w-[50rem] flex-wrap content-center items-center mt-[.5rem]">
                                    {movie.genres.map((genre) => (
                                        <Link key={genre.genre_id} href={`/movies/tag/${genre.name}`}>
                                            <div className="bg-[#5b5b5b] w-fit h-fit rounded-[10rem] font-inter text-[14px] p-[0_0.75rem_0.1rem_0.75rem] cursor-pointer hover:brightness-[80%]">
                                                {genre.name}
                                            </div>
                                        </Link>
                                    ))}

                                </div>
                            </div>
                            <svg width="1.7rem" height="1.7rem" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-auto">
                                <path d="M12.1771 0.950869L9.2747 7.23944C9.05654 7.71213 8.60889 8.03789 8.09202 8.10011L1.75159 8.86331C0.483443 9.01595 -0.0258224 10.5826 0.910175 11.4517L5.99772 16.1759C6.38162 16.5324 6.55172 17.0633 6.44645 17.5765L4.9552 24.8463C4.69908 26.0949 6.01831 27.0737 7.13903 26.4667L12.8246 23.387C13.2703 23.1456 13.8078 23.1456 14.2535 23.387L19.9391 26.4667C21.0598 27.0737 22.379 26.0949 22.1229 24.8463L20.6317 17.5765C20.5264 17.0633 20.6965 16.5324 21.0804 16.1759L26.1679 11.4517C27.1039 10.5826 26.5947 9.01595 25.3265 8.86331L18.9861 8.10011C18.4692 8.03789 18.0216 7.71213 17.8034 7.23944L14.901 0.950868C14.3647 -0.211016 12.7134 -0.211015 12.1771 0.950869Z" fill="#FEEC30"/>
                            </svg>
                            <p className="ml-[-0.5rem] font-inter text-[20px]">{movie.average_rating}</p>
                        </div>

                    ))}

                </div>

            </div>
        </>
    )
}