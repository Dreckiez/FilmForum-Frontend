"use client"

import { useRouter } from "next/navigation"
import { useState } from "react";
import Link from "next/link";
import styles from '@/styles/Register.module.css'
import { useNotification } from "@/context/NotificationContext";

export default function Register(){
    const router = useRouter();

    const { addNotification } = useNotification();

    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [password2, setConfirmPass] = useState('');
    const [error, setError] = useState<{[key: string]: string[]}>({});
    
    async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError({});

        const res = await fetch('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ username, email, password, password2 }),
            headers: { 'Content-Type': 'application/json' },
        });

        const data = await res.json();

        if (data.success) {
            addNotification("Register Successfully", "success");

            setTimeout(() => {
                router.push('/login');
            }, 500)
        }
        else {
            if(res.status === 400) {
                addNotification(`${data.message.password || data.message.username || data.message.email || 'Unknown error'}`, "error");
                // setError(data.message || {});
            }
            else {
                addNotification(`${data.message || 'Unknown error'}`, "error");
                // alert(`${res.status} - ${data.message || 'Unknown error'}`);
            }
        }
    }

    return (
        <>
            <div className="flex w-full h-[71px] items-center text-[1.3rem] dir-rtl max-sm:hidden"></div> 
            <div className="min-h-screen w-full top-0">
                <div className="flex justify-center mt-[.65rem] max-sm:mt-[4rem]">   
                    <div className="absolute flex justify-center w-full">
                        
                        <div className="flex items-center justify-center w-fit max-w-5/6 h-fit rounded-[3rem] max-sm:rounded-[1.2rem] bg-center bg-repeat bg-cover"
                        style={{backgroundImage: "url('/images/SUBG_blur.png')"}}>
                            <div className="flex items-center justify-center w-full rounded-[3rem] max-sm:rounded-[1.2rem] bg-[#1B1004DD] shadow-[0_0_1rem_#1B1004]">
                                
                                <div className="flex flex-col items-start justify-center mx-[15rem] my-[3rem] max-sm:my-[1rem] max-sm:mx-[2rem]">
                                    
                                    <div className="font-inter text-[2.5rem] max-sm:text-[1.6rem] pb-[1.5rem] max-sm:pb-[0.7rem] text-base/6">
                                        Create account
                                        <br/>
                                        <span className="font-inter text-[1rem] max-sm:text-[0.8rem]">
                                            Already got an account?
                                            <Link href="/login" className="ml-[.25rem]">
                                                <span className="text-[#1CBFFF] underline">
                                                    Login
                                                </span>
                                            </Link>
                                        </span>
                                    </div>

                                    
                                    <form onSubmit={handleRegister} className="left-5 flex flex-col gap-[1rem] max-sm:gap-[0.5rem]">
                                        
                                        <div>
                                            <label className={styles.Sign_up_font}>Username</label> <div className="h-[4px]"></div>
                                            <input type ="text" className={styles.Sign_up}  onChange={(e) => setUsername(e.target.value)} required></input>
                                            {error.username && <p className="text-red-500">{error.username.join(', ')}</p>}
                                        </div>
                                        
                                        <div>
                                            <label className={styles.Sign_up_font}>Email address</label> <div className="h-[4px]"></div>
                                            <input type="email" className={styles.Sign_up} onChange={(e) => setEmail(e.target.value)}></input>
                                            {error.email && <p className="text-red-500">{error.email.join(', ')}</p>}
                                        </div>
                                        
                                        <div>
                                            <label className={styles.Sign_up_font}>Password</label> <div className="h-[4px]"></div>
                                            <input type="password" className={styles.Sign_up} required onChange={(e) => setPassword(e.target.value)}></input> <div className="h-[4px]"></div>
                                            {error.password && <p className="text-red-500">{error.password.join(', ')}</p>}
                                            <p className="text-[1rem] text-[#a2a2a2] max-sm:hidden">At least 6 characters</p>
                                        </div>
                                        
                                        <div>
                                            <label className={styles.Sign_up_font}>Re-enter password</label> <div className="h-[4px]"></div>
                                            <input type="password" className={styles.Sign_up} required onChange={(e) => setConfirmPass(e.target.value)}></input> <div className="h-[10px]"></div>
                                        </div>

                                        {password2 && password2 !== password && (
                                            <p className="text-red-500 mt-[.5rem]">Passwords not match</p>
                                        )}
                                
                                        <div className="w-[18.1rem] max-sm:w-[13rem] h-[1px] bg-[#D0D0D0]"></div>
                                        
                                        <button type ="submit"
                                        className="font-inter flex items-center justify-center bg-[#F17F46] text-[1.55rem] rounded-full font-bold h-[3.1rem] w-[18.1rem]
                                        max-sm:w-[13rem] max-sm:text-[1rem] max-sm:h-[2rem]">
                                            CONTINUE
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