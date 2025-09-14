"use client";

import { useState } from "react";
import styles from '@/styles/SearchComponent.module.css';

function formatNumber(num: number) {
    if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm';
    } else if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
    } else {
        return num.toString();
    }
}

export default function TopFilter({setSearchType, moviecount, peoplecount, blogcount}: {setSearchType: (type: string) => void, moviecount: number, peoplecount: number, blogcount: number}) {
    const [selected, setSelected] = useState("st_1"); // initially selected

    const handleSelect = (id: string) => setSelected(id);

    return (
        <header className='flex justify-between text-xl text-white font-inter'>
            <div className={styles.top_filter}>
                <input type="radio" name="search_type" id="st_1" hidden={true} checked={selected === "st_1"}
                onChange={() => {
                    handleSelect("st_1");
                    setSearchType("Movies");
                }}></input>
                <input type="radio" name="search_type" id="st_3" hidden={true} checked={selected === "st_3"}
                onChange={() => {
                    handleSelect("st_3")
                    setSearchType("People");
                }}></input>
                <input type="radio" name="search_type" id="st_4" hidden={true} checked={selected === "st_4"}
                onChange={() => {
                    handleSelect("st_4");
                    setSearchType("Blog");
                }}></input>
                <label htmlFor="st_1"  className={selected === "st_1" ? styles.label_checked : styles.lbl1}>
                    <div className={styles.row}>
                        <p>Movies</p>
                        <svg width="0.75rem" height="0.8125rem" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.69629 0.5V1.83333H8.32129V0.5H2.82129V1.83333H1.44629V0.5H0.0712891V12.5H1.44629V11.1667H2.82129V12.5H8.32129V11.1667H9.69629V12.5H11.0713V0.5H9.69629ZM2.82129 9.83333H1.44629V8.5H2.82129V9.83333ZM2.82129 7.16667H1.44629V5.83333H2.82129V7.16667ZM2.82129 4.5H1.44629V3.16667H2.82129V4.5ZM9.69629 9.83333H8.32129V8.5H9.69629V9.83333ZM9.69629 7.16667H8.32129V5.83333H9.69629V7.16667ZM9.69629 4.5H8.32129V3.16667H9.69629V4.5Z"
                            fill="#ffffff"/>
                        </svg>
                        <div className="px-[0.75rem] ml-auto bg-[#d9d9d9] rounded-[20rem] text-[#000000] leading-[1.1rem]">
                            {formatNumber(moviecount)}
                        </div>
                    </div>
                </label>
                <label htmlFor="st_3" className={selected === "st_3" ? styles.label_checked : styles.lbl3}>
                    <div className={styles.row}>
                        <p>People</p>
                        <svg width="0.75rem" height="0.75rem" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.01573 3.025C2.01573 2.22272 2.33766 1.4533 2.91068 0.886002C3.48371 0.318705 4.26091 0 5.07129 0C5.88167 0 6.65887 0.318705 7.23189 0.886002C7.80492 1.4533 8.12685 2.22272 8.12685 3.025C8.12685 3.82728 7.80492 4.5967 7.23189 5.164C6.65887 5.7313 5.88167 6.05 5.07129 6.05C4.26091 6.05 3.48371 5.7313 2.91068 5.164C2.33766 4.5967 2.01573 3.82728 2.01573 3.025ZM0.0712891 9.35C0.0712891 8.62066 0.363947 7.92118 0.884881 7.40546C1.40582 6.88973 2.11235 6.6 2.84907 6.6H7.29351C8.03022 6.6 8.73676 6.88973 9.2577 7.40546C9.77863 7.92118 10.0713 8.62066 10.0713 9.35V11H0.0712891V9.35Z" 
                            />
                        </svg>
            
                        <div className="px-[0.75rem] ml-auto bg-[#d9d9d9] rounded-[20rem] text-[#000000] leading-[1.1rem]">
                            {formatNumber(peoplecount)}
                        </div>
                    </div>
                </label>
                <label htmlFor="st_4" className={selected === "st_4" ? styles.label_checkedd : styles.lbl4}>
                    <div className={styles.row}>
                        <p>Blog</p>
                        <svg width="0.8125rem" height="0.8125rem" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.07129 1.5H13.0713H7.07129ZM7.07129 4.83333H13.0713H7.07129ZM1.07129 8.16667H13.0713H1.07129ZM1.07129 11.5H13.0713H1.07129Z" />
                            <path d="M7.07129 1.5H13.0713M7.07129 4.83333H13.0713M1.07129 8.16667H13.0713M1.07129 11.5H13.0713"  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M1.07129 1.5H4.40462V4.83333H1.07129V1.5Z" 
                            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>

                        <div className="px-[0.75rem] ml-auto bg-[#d9d9d9] rounded-[20rem] text-[#000000] leading-[1.1rem]">
                            {formatNumber(blogcount)}
                        </div>
                    </div>
                </label>
            </div>
        </header>
    );
}