"use client";

import Link from 'next/link';
import AccountMenu from './AccountMenu';
import Menu from './Menu';
import { useUser } from '@/context/UserContext';
import SearchBar from './SearchBar';

export default function Header(){
    const { isLoggedIn } = useUser();

    return (
        <header className='flex justify-between text-xl text-white'>
          <div className='fixed bg-gradient-to-b from-[#0f0500DD] to-[#0000001A] w-full inset-x-0 top-0 z-50 font-hammer'>

            <div className="max-sm:hidden">
              <div className="flex min-h-[50px] my-[0.5rem] px-[2.5rem] justify-between text-[1.2rem] bottom-0">
                <div className="flex gap-[0.5rem] items-center max-sm:hidden" >
                    
                    <Link href="/">
                        <div className="flex flex-row w-full whitespace-nowrap mr-[.5rem]">
                            <img src="/svg/Header/Film.svg" className="h-[2.2rem] pb-[0.3rem] pr-[0.1rem]"/>
                            <div className="text-[#FFA435] text-[1.45rem] mt-[.05rem]" >
                                Film<span className="text-[1rem]"> </span>Forum
                            </div>
                        </div>
                    </Link>
                    
                    <Menu />
                    <div className="w-[2px] min-w-[2px] h-[1.5rem] bg-[#ffffff] pt-[0.2rem] mr-[.2rem]"></div>
                    <Link href={isLoggedIn ? "/watchlists" : "/login"}>
                      <img src="/svg/Header/Watchlist.svg" className="h-[1.9rem] cursor-pointer hover:brightness-80"/>
                    </Link>
                    <div className="w-[2px] min-w-[2px] h-[1.5rem] bg-[#ffffff] pt-[0.2rem] mr-[.2rem]"></div>
                    
                    <Link href="/blogs">
                      <img src="/svg/Header/Blog.svg" className="h-[1.5rem] cursor-pointer hover:brightness-80"/>     
                    </Link>
        
                    
                </div>
    
                
                <div className="flex flex-row-reverse gap-[1rem] items-center text-[1rem] max-md:hidden font-hammer">
                    {isLoggedIn ? (
                      <AccountMenu />
                    ) : (
                      <>
                        <div className="flex w-[auto] bg-[#DD3320] text-[18px] items-center justify-center rounded-full px-[1rem] cursor-pointer hover:brightness-80" >
                            <Link href="/login">Login</Link>
                        </div>
                        <div className='cursor-pointer hover:brightness-80 text-[18px]'>
                            <Link href="/register">Signup</Link>
                        </div>
                      </>
                    )}
                    <Link href={isLoggedIn ? "/blogs/createblog" : "/login"} className='hover:brightness-80'>
                    {/* <Link href="/blog/createblog" className='hover:brightness-80'> */}
                      <img src="/svg/Header/Create.svg"  className="h-[1rem] w-auto"/>
                    </Link>
                    <SearchBar/>
                </div>
    
                
              </div>
            </div>


          </div>
        </header>
    )
}