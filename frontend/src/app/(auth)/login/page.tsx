"use client"

import Link from "next/link"
import { useRouter } from "next/navigation";
import { useState } from "react"
import { useNotification } from "@/context/NotificationContext";
import styles from '@/styles/Register.module.css'
import { useUser } from "@/context/UserContext";
import { useWatchlists } from "@/context/WatchlistsContext";

export default function Login(){
    const router = useRouter();

    const { addNotification, updateNotification } = useNotification();
    const { fetchUserProfile } = useUser();
    const { fetchWLMeta } = useWatchlists();
    
    const [username_or_email, setUsernameEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<{[key: string]: string[]}>({});

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError({});

        const noti = addNotification("Logging In", "loading");

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username_or_email, password }),
            headers: { 'Content-Type': 'application/json' },
        });

        const data = await res.json();

        if (data.success) {
            updateNotification(noti, {message: "Login Successfully!", type: "success"});
            fetchUserProfile();
            fetchWLMeta();

            setTimeout(() => {
                router.push('/');
                router.refresh();
            }, 500);
        }
        else {
            if(res.status === 400) {
                setError(data.message || {});
                // alert(`${res.status} - ${data.message}`);
                updateNotification(noti, {message: `${data.message.detail}`, type: "error"});
            }
            else {
                // alert(`${res.status} - ${data.message || 'Unknown error'}`);
                updateNotification(noti, {message: `${data.message.detail || 'Unknown error'}`, type: "error"});
            }
        }
    }


    return (
        <>
            <div className="min-h-screen w-full top-0">
                <div className="flex justify-center mt-[6rem] max-sm:mt-[4rem]">
                    {/* <span className="w-full h-full rounded-[50px] shadow-[0_0_15px_#1B1004] "></span> */}
                    
                    
                    <div className="mt-[3.3rem] absolute flex justify-center w-full rounded-[3rem]">
                        <div className="flex items-center justify-center w-fit max-w-5/6 h-fit rounded-[3rem] bg-center bg-repeat bg-cover max-sm:rounded-[1.2rem]"
                        style={{backgroundImage: "url('images/SUBG_blur.png')"}}>
                            <div className="flex items-center justify-center w-full rounded-[3rem] bg-[#1B1004DD] shadow-[0_0_1rem_#1B1004] max-sm:rounded-[1.2rem]">
                                <div className="flex flex-col items-start justify-center mx-[6rem] my-[3rem] max-sm:my-[1rem] max-sm:mx-[2rem]">
                                    <div className="font-inter text-[2.5rem] pb-[25px] text-base/6 max-sm:text-[1.6rem] max-sm:pb-[0.7rem]">
                                        Log in
                                        <br/>
                                        <span className="font-inter text-[16px] max-sm:text-[0.8rem]">
                                            Don't have an account?
                                            <Link href="/register" className="ml-[.25rem]">
                                                <span className="text-[#1CBFFF] underline">
                                                    Signup
                                                </span>
                                            </Link>
                                        </span>
                                    </div>

                                    <form onSubmit={handleLogin} className="left-5 flex flex-col gap-[1rem]">
                                        {error.detail && <p className="text-red-500">{error.detail}</p>}
                                        <div>
                                            <label className={styles.Sign_up_font} >Username / Email address</label> <div className="h-[4px]"></div>
                                            <input type ="text" className={styles.Sign_up} required onChange={(e) => setUsernameEmail(e.target.value)}></input>
                                        </div>
                                        <div>
                                            <label className={styles.Sign_up_font}>Password</label> <div className="h-[4px]"></div>
                                            <input type="password" className={styles.Sign_up} required onChange={(e) => setPassword(e.target.value)}></input> <div className="h-[4px]"></div>
                                            <p className="text-[16px] text-[#a2a2a2] w-[12rem] max-sm:text-[.7rem]">Password must be over 6 characters</p>
                                            <a > <p className="text-[#525151] text-[1rem] text-base/4 max-sm:text-[0.8rem]">Forgot your password?</p></a>
                                        </div>
                                        <div className="w-[18.1rem] max-sm:w-[13rem] h-[1px] bg-[#D0D0D0]"></div>
                                        <button type ="submit"
                                        className="flex items-center justify-center bg-[#F17F46] text-[1.55rem] rounded-full font-bold h-[3.1rem] w-[18.1rem] max-sm:w-[13rem] max-sm:text-[1rem] max-sm:h-[2rem]">
                                            LOGIN
                                        </button>
                                    </form>
                                </div>
                            </div>  
                        </div>    
                    </div>
                </div>
            </div>
        </>
    )
}