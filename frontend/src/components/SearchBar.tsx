"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function SearchBar(){
    const router = useRouter();
    
    const [SearchInput, setInput] = useState("");
    
    return (
        <div className="relative w-fit h-fit">
            <input onKeyDown={(e) => {
                if (e.key === "Enter" && SearchInput.trim() !== ""){
                    setInput("");
                    router.push(`/search?search=${SearchInput}`)
                }
            }} className="w-[15rem] h-[2rem] bg-[#ffffff] rounded-[0.5rem] pl-[2rem] font-inter text-[#2b2b2b] z-0 focus:outline-none" 
            placeholder="Enter search..." value={SearchInput} onChange={(e) => setInput(e.target.value)}></input>   
            
            <button onClick={() => {
                if (SearchInput.trim() !== ""){
                    setInput("");
                    router.push(`/search?search=${SearchInput}`)
                }
            }} type="button" className="absolute left-[-0.5rem] z-1 scale-[0.8] top-[-0.4rem]">
                <svg width="2.875rem" height="2.875rem" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M31.2502 29.2502L27.812 25.812M27.812 25.812C28.4001 25.2238 28.8666 24.5256 29.1849 23.7572C29.5032 22.9888 29.667 22.1652 29.667 21.3335C29.667 20.5018 29.5032 19.6782 29.1849 18.9098C28.8666 18.1414 28.4001 17.4432 27.812 16.855C27.2238 16.2669 26.5256 15.8004 25.7572 15.4821C24.9888 15.1638 24.1652 15 23.3335 15C22.5018 15 21.6782 15.1638 20.9098 15.4821C20.1414 15.8004 19.4432 16.2669 18.855 16.855C17.6673 18.0428 17 19.6537 17 21.3335C17 23.0132 17.6673 24.6242 18.855 25.812C20.0428 26.9997 21.6537 27.667 23.3335 27.667C25.0132 27.667 26.6242 26.9997 27.812 25.812Z" 
                    stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
        </div>
    )
}