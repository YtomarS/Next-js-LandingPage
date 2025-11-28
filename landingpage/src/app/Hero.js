import Image from "next/image";
import Link from "next/link";
import { LuUserCog } from "react-icons/lu";
import { TbBooks } from "react-icons/tb";
import { FaFire } from "react-icons/fa";
import { RiShutDownLine } from "react-icons/ri";
import { FaUsersGear } from "react-icons/fa6";

export default function Hero() {
  return (
    <div className="max-w-full flex justify-center min-h-screen bg-[#00002ebf] p-6 pb-10">
        <div className="space-y-6">
            {/* 1st Child (Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 rounded-xl p-3">
                <div className=" text-white m-12 py-10 ">
                    <span className="text-4xl font-bold text-gray-300">Learn Fluent:Master a New Language Anytime, Anywhere</span>
                    <p className="py-5 text-xl ">Unlock your potential with personalized lessons, real-time practice, and fun challenges.
                         Start your language journey today — speak confidently tomorrow.</p>
                    <Link className="py-3 px-5 mt-6 md:py-2  border rounded-lg " href="#">Get Started Free</Link>
                </div>
                <div className="text-white md:ml-15 ">
                    <Image width={400} height={200} className="rounded-4xl md:ml-10 p-3" src="/user.jpeg" alt="#" loading="eager" />
                </div>
            </div>

            {/* 2nd Child (Grid) */}
            <span className="text-3xl px-1 font-bold text-white sm:pl-8 md:pl-10">Features That Make Learning Effortless and Fun</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-6 rounded-xl ">
                <div className=" text-white p-10 ">
                    <LuUserCog className="text-6xl text-center mb-2 "/>
                    <span className="text-xl ">Personalized Learning Paths</span>
                    <p className="text-lg">Tailored lessons adapt to your skill level and goals,
                        ensuring steady progress without overwhelm.</p>
                </div>
                <div className=" text-white p-10 ">
                    <TbBooks className="text-6xl text-center mb-2"/>
                    <span className="text-xl ">Interactive Speaking Practice</span>
                    <p className="text-lg">Use AI-powered voice recognition to practice pronunciation and get instant feedback.</p>
                </div>
                <div className=" text-white p-10 ">
                    <FaFire className="text-6xl text-center mb-2"/>
                    <span className="text-xl ">Gamified Challenges & Rewards</span>
                    <p className="text-lg">Stay motivated with daily quizzes, streaks, and badges that turn learning into a game.</p>
                </div>
                <div className=" text-white p-10">
                    <RiShutDownLine className="text-6xl text-center mb-2"/>
                    <span className="text-xl ">Offline Mode </span>
                    <p className="text-lg">Download lessons and practice anywhere, even without internet access.</p>
                </div>
                <div className=" text-white p-10 ">
                    <FaUsersGear className="text-6xl text-center mb-2"/>
                    <span className="text-xl ">Cultural Insights & Real Conversations</span>
                    <p className="text-lg">Cultural Insights & Real Conversations</p>
                </div>
            </div>

            {/* 3rd Child (Grid) */}
            <span className="text-3xl px-1 font-bold text-white sm:pl-8 md:pl-10 mt-5">What Our Users Say</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:pl-8 md:pl-10  mt-5">
                <div className="text-black p-5 border-3 border-amber-500 rounded-tr-2xl ">
                    <p className="p-3 text-white font-bold">“Learn Fluent helped me go from zero to conversational in just 3 months! The speaking practice is a game changer.”</p>
                    <span className="text-white text-xl"> — Sarah M., Spanish learner</span>
                </div>
                <div className="text-black p-5 border-3 border-pink-500  rounded-tr-2xl ">
                    <p className="p-3 text-white font-bold">“I love the daily challenges — they keep me coming back every day. The app feels like a personal tutor in my pocket.”</p>
                    <span className="text-white text-xl">— Jason L., French learner</span>
                </div>
                <div className="text-black p-5 border-3 border-orange-500  rounded-tr-2xl">
                    <p className="p-3 text-white font-bold">“Offline mode saved me during my travels. I could practice anytime without worrying about Wi-Fi.”</p>
                    <span className="text-white text-xl">— Priya K., Japanese learner</span>
                </div>
                <span className="mt-3">
                    <Link className="py-3 px-2 border bg-linear-to-r from-orange-500 to-orange-800 rounded-md " href="#">Download Now</Link>
                </span>
            </div>
        </div>
    </div>
  );
}
