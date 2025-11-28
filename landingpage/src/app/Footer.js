"use client"
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link"

export default function Footer() {
  return (
    <>
        <div className="bg-[#00002ebf] text-center sm:px-8 md:px-13 py-25 bg-[#52a2a1] rounded">
            <span className="text-3xl font-bold text-black pl-5 ">Connect with us : </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">

                <div className="flex flex-col self-center  text-white p-4 rounded">
                    <h3 className="text-2xl text-black">© 2025 Learn With us Inc.</h3>
                    <p className="text-xl text-black py-5">All rights reserved.</p>
                </div>
                <div className="flex flex-col self-center text-white p-4 rounded">
                    <h3 className="text-2xl text-black">Privacy Policy | Terms of Service</h3>
                    <p className="text-xl text-black py-5">Contact: ytomars9837@gmail.com </p>
                </div>
                <div className="flex flex-col  justify-center text-white mx-5 ">
                    <h3 className="text-2xl text-black mx-5 ml-5">Follow us:</h3>
                    <span className="flex text-black justify-center gap-5 py-5 pl-4 ">
                        <Link className="text-3xl hover:scale-125 duration-300" href="https://github.com/ytomars" target="_blank"> <FaGithub/> </Link>
                        <Link className="text-3xl hover:scale-125 duration-300" href="https://linkedin.com/in/yogesh-singh8057" target="_blank"> <FaLinkedinIn/> </Link>
                        <Link className="text-3xl hover:scale-125 duration-300" href="https://www.instagram.com/yst8057" target="_blank"> <FaInstagram/> </Link>
                    </span>
                </div>
            </div>
        </div>

    </>
    
  )
}
