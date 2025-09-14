"use client";

import Link from "next/link"
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import UserProfileTab from "@/components/UserProfileTab";
import styles from "@/styles/EditProfile.module.css";
import { useUser } from "@/context/UserContext";
import { useWatchlists } from "@/context/WatchlistsContext";
import { dateDiff } from "@/utils/dateDiff";

type Profile = {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    role: string;
    review_count: number;
    rating_count: number;
    blog_count: number;
    comment_count: number;
    avatar: string;
    gender: string;
    biography: string;
}

export default function Profile(){
    const params = useParams();
    const userID = params.userID as string;

    const [profile_error, setProfileError] = useState(false);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loadingProfile, setLoadingProfile] = useState(true);
    const [isUserProfile, setIsUserProfile] = useState(false);

    const { user } = useUser();
    const { watchlistsMetadata } = useWatchlists();
    
    const fetchUserProfile = async () => {
        try {
            const res = await fetch(`/api/users/${userID}/`, {
                method: 'GET',
            });

            if (!res.ok) {
                setProfileError(true);
            }
            else {
                const profile_data = await res.json();
                setProfile(profile_data.message)
                setIsUserProfile(user?.id === profile_data.message.id);
            }
            setLoadingProfile(false);
        }
        catch (error) {
            setProfileError(true);
            setLoadingProfile(false);
        }
    }
    
    useEffect(() => {

        fetchUserProfile();
    }, [userID, user]);

    

    return (
        <>
            {loadingProfile ? (
                <div className={`${styles.BGIMG} flex justify-center`}>
                    <div className="w-[83rem] p-[0_2rem] mt-[6rem] relative">
                        <div className="absolute top-0 left-[2rem] flex flex-col gap-[1rem]">
                            <div className="flex items-start">
                                <div className="w-[9.2rem] h-[9.2rem] rounded-[20rem] overflow-hidden animate-pulse shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `0.2rem solid #fff`}}>
                                </div>
                            </div>
                            <div className="font-inter_bold text-[27px] h-[2rem] w-[11.5rem] animate-pulse bg-[#3b3b3b] opacity-20 rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]"></div>

                            <div className="font-inter_light text-[#dddddd] h-[1.2rem] w-[6rem] animate-pulse bg-[#3b3b3b] opacity-20 rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]"></div>

                            <div className="flex gap-[1.2rem]">
                                <div className="mt-[1rem] flex flex-col items-center h-[3.5rem] w-[4.5rem] animate-pulse bg-[#3b3b3b] opacity-20 rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                </div>

                                <div className="mt-[1rem] flex flex-col items-center h-[3.5rem] w-[4.5rem] animate-pulse bg-[#3b3b3b] opacity-20 rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                </div>

                                <div className="mt-[1rem] flex flex-col items-center h-[3.5rem] w-[4.5rem] animate-pulse bg-[#3b3b3b] opacity-20 rounded-xs shadow-[0_0_1rem_rgba(0,0,0,0.5)]">
                                </div>
                            </div>
                        </div>

                        <div className="absolute left-[50%] translate-x-[-50%] w-[41rem] h-[40rem] animate-pulse rounded-[.75rem] bg-[#65656526] flex flex-col justify-start items-center p-[.75rem] overflow-hidden gap-[1rem] shadow-[0_0_1.5rem_rgba(0,0,0,0.4)]">
                            
                        </div>

                        <div className="absolute top-0 right-[2rem] flex flex-col items-center gap-[1rem] font-inter">
                        </div>
                    </div>
                </div>
            ) : (
                profile_error ? (
                    <div className={`${styles.BGIMG} flex justify-center items-center`}>
                        <div className="flex gap-[.4rem] justify-center mt-[20rem]">
                            <div className="pt-[1.15rem]">
                                <svg width="55" height="49" viewBox="0 0 55 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M27.083 34.8333C27.7205 34.8333 28.2552 34.6173 28.6872 34.1853C29.1192 33.7533 29.3345 33.2193 29.333 32.5833C29.3315 31.9473 29.1155 31.4133 28.685 30.9813C28.2545 30.5493 27.7205 30.3333 27.083 30.3333C26.4455 30.3333 25.9115 30.5493 25.481 30.9813C25.0505 31.4133 24.8345 31.9473 24.833 32.5833C24.8315 33.2193 25.0475 33.7541 25.481 34.1875C25.9145 34.6211 26.4485 34.8363 27.083 34.8333ZM27.083 25.8333C27.7205 25.8333 28.2552 25.6173 28.6872 25.1853C29.1192 24.7533 29.3345 24.2193 29.333 23.5833V14.5833C29.333 13.9458 29.117 13.4118 28.685 12.9813C28.253 12.5508 27.719 12.3348 27.083 12.3333C26.447 12.3318 25.913 12.5478 25.481 12.9813C25.049 13.4148 24.833 13.9488 24.833 14.5833V23.5833C24.833 24.2208 25.049 24.7556 25.481 25.1876C25.913 25.6196 26.447 25.8348 27.083 25.8333ZM27.083 46.0833C23.9705 46.0833 21.0455 45.4923 18.308 44.3103C15.5705 43.1283 13.1893 41.5256 11.1643 39.5021C9.13926 37.4786 7.53651 35.0973 6.35601 32.3583C5.17551 29.6193 4.58451 26.6943 4.58301 23.5833C4.58151 20.4723 5.17251 17.5473 6.35601 14.8083C7.53951 12.0693 9.14226 9.68806 11.1643 7.66456C13.1863 5.64106 15.5675 4.03831 18.308 2.85631C21.0485 1.67431 23.9735 1.08331 27.083 1.08331C30.1925 1.08331 33.1175 1.67431 35.858 2.85631C38.5985 4.03831 40.9797 5.64106 43.0017 7.66456C45.0237 9.68806 46.6272 12.0693 47.8122 14.8083C48.9972 17.5473 49.5875 20.4723 49.583 23.5833C49.5785 26.6943 48.9875 29.6193 47.81 32.3583C46.6325 35.0973 45.0297 37.4786 43.0017 39.5021C40.9737 41.5256 38.5925 43.129 35.858 44.3125C33.1235 45.496 30.1985 46.0863 27.083 46.0833ZM27.083 41.5833C32.108 41.5833 36.3642 39.8396 39.8517 36.3521C43.3392 32.8646 45.083 28.6083 45.083 23.5833C45.083 18.5583 43.3392 14.3021 39.8517 10.8146C36.3642 7.32706 32.108 5.58331 27.083 5.58331C22.058 5.58331 17.8018 7.32706 14.3143 10.8146C10.8268 14.3021 9.08301 18.5583 9.08301 23.5833C9.08301 28.6083 10.8268 32.8646 14.3143 36.3521C17.8018 39.8396 22.058 41.5833 27.083 41.5833Z" fill="#fff"/>
                                </svg>
                            </div>
                            <p className="font-roboto_medium text-[56px] text-[#fff]">Error Loading Profile</p>
                        </div>
                    </div>
                ) : (
                    <div className={`${styles.BGIMG} flex justify-center`}>
                        {profile && (
                            <div className="w-[83rem] p-[0_2rem] mt-[6rem] relative">
                                <div className="absolute top-0 left-[2rem] flex flex-col gap-[1rem]">
                                    <div className="flex items-start">
                                        <div className="w-[9.2rem] h-[9.2rem] rounded-[20rem] overflow-hidden shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `0.2rem solid #fff`}}>
                                            {profile.avatar ? (
                                                <img className="w-full h-full object-cover object-center" src={profile.avatar} />
                                            ) : (
                                                <img className="w-full h-full object-cover object-center" src="/images/default_person.webp" />
                                            )}
                                        </div>
                                        {isUserProfile && (
                                            <Link href='/profile/changeprofile' className="w-fit flex items-center gap-[0.2rem] bg-[#4d4d4d] px-[0.4rem] rounded-[0.35rem] hover:brightness-[80%] cursor-pointer">
                                                <svg width="0.8125rem" height="1.125rem" viewBox="0 0 13 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11.6401 5.27226L12.7211 3.32284C12.8258 3.13928 12.8537 2.92172 12.7985 2.71769C12.7434 2.51365 12.6098 2.33972 12.4268 2.23389L9.15876 0.38218C8.9752 0.277431 8.75764 0.249577 8.55361 0.304701C8.34958 0.359826 8.17565 0.493449 8.06981 0.676387L6.96088 2.58364L11.6401 5.27226ZM0.764877 13.3897L1.756 17.0582L5.42447 16.0671L11.0384 6.29663L6.37885 3.61929L0.764877 13.3897Z" fill="#DDDDDD" fillOpacity="0.866667"/>
                                                </svg>
                                                <p>Edit profile</p>
                                            </Link>
                                        )}
                                    </div>
                                    <p className="font-inter_bold text-[27px]">{profile.username}</p>
    
                                    <p className="font-inter_light text-[#dddddd] mt-[-1rem]">{profile.biography ?? ""}</p>
    
                                    <div className="flex gap-[1.2rem]">
                                        <div className="mt-[1rem] flex flex-col items-center">
                                            <p className="font-inter_bold">{profile.blog_count}</p>
                                            <p className="font-inter_bold text-[#a2a2a2]">Blogs</p>
                                        </div>
    
                                        <div className="mt-[1rem] flex flex-col items-center">
                                            <p className="font-inter_bold">{profile.review_count}</p>
                                            <p className="font-inter_bold text-[#a2a2a2]">Reviews</p>
                                        </div>
    
                                        <div className="mt-[1rem] flex flex-col items-center">
                                            <p className="font-inter_bold">{profile.comment_count}</p>
                                            <p className="font-inter_bold text-[#a2a2a2]">Comments</p>
                                        </div>
                                    </div>
                                </div>
    
                                <div className="absolute left-[50%] translate-x-[-50%] w-[41rem] h-fit rounded-[.75rem] bg-[#65656526] flex flex-col justify-start items-center p-[.75rem] overflow-hidden gap-[1rem] shadow-[0_0_1.5rem_rgba(0,0,0,0.4)]">
                                    
                                    <UserProfileTab refetchProfile={fetchUserProfile} userID={profile.id} username={profile.username} isUserProfile={isUserProfile}></UserProfileTab>
                                    
                                </div>
    
                                <div className="absolute top-0 right-[2rem] flex flex-col items-center gap-[1rem] font-inter">
                                    {isUserProfile && (
                                        <>
                                            <p>Your watchlists</p>
                                            {watchlistsMetadata.map((watchlist) => (
                                                <Link key={watchlist.id} href={`/watchlists/${watchlist.id}`}>
                                                    <div className="w-[17rem] h-[6.8rem] bg-[#00000020] rounded-[.75rem] overflow-hidden relative p-[1rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `1px solid #fff`}}>
                                                        <p className="text-[1rem] text-white mb-[.75rem]">{watchlist.name}</p>
                                                        <p className="text-[.85rem] text-[#a2a2a2]">{watchlist.created_at === watchlist.updated_at ? `Created ${dateDiff(watchlist.created_at)}`  : `Updated ${dateDiff(watchlist.created_at)}`} ago</p>
                                                        {/* <p className="text-[.85rem] text-[#a2a2a2]">{watchlist.} titles</p> */}
                                                        <div className="absolute right-[1rem] top-[.5rem] w-[3.8rem] h-[85%] rounded-[.3rem] overflow-hidden">
                                                            <img src={watchlist.first_poster} />
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
    
                    </div>
                )

            )}
        </>
    )
}