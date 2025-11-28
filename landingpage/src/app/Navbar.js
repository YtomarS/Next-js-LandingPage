"use client"
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    const [mobileDrawer, setMobileDrawer]=useState();
      const toggLeNavbar = () =>{
            setMobileDrawer(!mobileDrawer);
      };
    
      const navItems =[
        {label:"Features"},{label:"Workflow"},{label:"Pricing"},{label:"About"} ];
    
  return (
    <>
  {/*   NavBar     */}
        <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
            <div className="container px-4 mx-auto relative text-sm">
                <div className="flex justify-between items-center">
                    <div className="flex items-center shrink-0">
                      <Image width={50} height={50} className=" mr-2 rounded-lg cursor-pointer" src="/logo.png" alt="#" loading="eager" />
                        <span className="text-xl tracking-tight font-bold">Speech</span>
                    </div>
                    <ul className="hidden lg:flex ml-14 space-x-12">
                      { navItems.map((item,index) => (
                        <li key={index}>
                          <Link className="text-lg" href="#">{item.label} </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="hidden lg:flex justify-center space-x-12 items-center">
                      <Link href="#" className="py-2 px-3 border rounded-md" >SignIn</Link>
                      <Link href="#" className="bg-linear-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
                         >Create an account </Link>
                    </div>
                    <div className="lg:hidden md:flex flex-col justify-end">
                      <button onClick={toggLeNavbar}>
                        {mobileDrawer ? <RxCross2 className="text-2xl"/> : <IoMenu className="text-2xl" />}
                      </button>
                    </div>
                </div>
                {mobileDrawer && (
                  <div className="bg-[#00002ebf] fixed right-0 z-20 •bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
                    <ul>
                      { navItems.map((item,index) => (
                        <li key={index} className="py-3">
                          <Link href="#">{item.label} </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="flex space-x-6 mt-3">
                      <Link href="#" className="py-2 px-3 border rounded-md " >SignIn</Link>
                      <Link href="#" className="bg-linear-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
                         >Create an account </Link>
                    </div>
                  </div>
                )}
            </div>
        </nav>
    </>
  )         
}
