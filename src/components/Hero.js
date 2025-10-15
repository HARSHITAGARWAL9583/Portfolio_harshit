// import { RxGithubLogo } from "react-icons/rx";
// import { FaLinkedin } from "react-icons/fa";
// import { SiGeeksforgeeks } from "react-icons/si";
// import { FaSquareInstagram } from "react-icons/fa6";
// function Hero() {
//     return (
//         <div className="w-full bg-white ">
//             <div className="relative w-full min-h-screen">
//                 <div className="absolute left-0 md:h-[163%] w-full md:w-[32%] bg-[#e6dace]"></div>
//                 <div className="absolute md:left-40 md:top-20 max-w-5xl w-full py-20 ">
//                     <div className="w-full flex flex-col md:flex-row gap-12">
//                         {/* left side image profile */}
//                         <div className="w-full md:w-[40%] bg-[#F4ECE6]">
//                             <div className="flex flex-col items-center mx-auto p-12">
//                                 <img src="/images/photo_2025-10-13_16-13-50.jpg" className="w-55 h-55 rounded-full object-cover"></img>
//                                 <h1 className="font-bold etx-xl sm:text-2xl  mt-6 mb-6 text-center">Harshit Agarwal</h1>
//                                 <div className="border-t-2 border-t-blue-500  w-16 mb-6"></div>
//                                 <p className="uppercase mb-6">Frontend Developer</p>
//                             </div>
//                             <div className="mt-12 bg-white w-full flex gap-6 text-2xl text-center items-center justify-center py-4 space-x-4">
//                                 <a href="https://github.com/harshitagarwal9583"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="hover:text-black hover:scale-110 transition-all">
//                                     <RxGithubLogo />
//                                 </a>
//                                 <a
//                                     href="https://www.linkedin.com/in/harshit-agarwal-a7586a301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="hover:text-blue-700 hover:scale-110 transition-all"
//                                 >
//                                     <FaLinkedin />
//                                 </a>
//                                 <a
//                                     href="https://www.geeksforgeeks.org/user/harshitagaif8q/"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="hover:text-green-600 hover:scale-110 transition-all"
//                                 >
//                                     <SiGeeksforgeeks />
//                                 </a>
//                                 <a
//                                     href="https://www.instagram.com/_harshit_agarwal29?igsh=NTJpOHk2dndrNzh6"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="hover:text-pink-600 hover:scale-110 transition-all"
//                                 >
//                                     <FaSquareInstagram />
//                                 </a>                            </div>
//                         </div>
//                         {/* right side content  */}
//                         <div className="w-full md:w-1/2  text-center md:text-left px-6  ">
//                             <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-8xl font-bold mb-6">Harshit <br></br> Agarwal</h1>
//                             <p className="text-md md:text-2xl  mb-6 font-semibold">here's who i am & what i do</p>
//                             {/* buttons */}
//                             <div className=" flex gap-2">
//                                 <a href="https://drive.google.com/file/d/1zOxU4Fbd0cnAWghRLSI2345XTlOnNL_N/view?usp=drivesdk"><button className="px-8 py-2 bg-blue-500 text-white rounded-full cursor-pinter hover:bg-white hover:text-black hover:border hover:border-gray-700">RESUME</button></a>
//                                 <a href="projects"><button className="px-8 py-2 bg-blue-500 text-white rounded-full cursor-pointer hover:bg-white hover:text-black hover:border hover:border-gray-700">PROJECTS</button></a>
//                             </div>
//                             <p className="mt-12 mb-12 text-xl">Hello, I'm Harshit Agarwal, a passionate Frontend Developer who loves turning creative ideas into beautiful and functional web experiences.                        </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Hero;

import { RxGithubLogo } from "react-icons/rx";
import { FaLinkedin } from "react-icons/fa";
import { SiGeeksforgeeks } from "react-icons/si";
import { FaSquareInstagram } from "react-icons/fa6";

function Hero() {
    return (
        <div className="w-full bg-white">
            <div className="relative w-full min-h-[90vh]">
                <div className="absolute left-0 top-0 h-full md:h-[120%] w-full md:w-[32%] bg-[#e6dace]"></div>
                <div className="relative md:left-40 md:top-10 max-w-5xl w-full py-16 px-4">
                    <div className="w-full flex flex-col md:flex-row gap-12">
                        {/* left side image profile */}
                        <div className="w-full md:w-[40%] bg-[#F4ECE6] rounded-lg shadow-md">
                            <div className="flex flex-col items-center mx-auto p-10">
                                <img
                                    src="/images/photo_2025-10-13_16-13-50.jpg"
                                    className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-md"
                                />
                                <h1 className="font-bold text-2xl mt-6 mb-4 text-center">Harshit Agarwal</h1>
                                <div className="border-t-2 border-t-blue-500 w-16 mb-4"></div>
                                <p className="uppercase mb-6 text-gray-700">Frontend Developer</p>
                            </div>
                            <div className="bg-white w-full flex gap-6 text-2xl text-center items-center justify-center py-4 border-t">
                                <a
                                    href="https://github.com/harshitagarwal9583"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-black hover:scale-110 transition-all"
                                >
                                    <RxGithubLogo />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/harshit-agarwal-a7586a301"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-blue-700 hover:scale-110 transition-all"
                                >
                                    <FaLinkedin />
                                </a>
                                <a
                                    href="https://www.geeksforgeeks.org/user/harshitagaif8q/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-green-600 hover:scale-110 transition-all"
                                >
                                    <SiGeeksforgeeks />
                                </a>
                                <a
                                    href="https://www.instagram.com/_harshit_agarwal29"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-pink-600 hover:scale-110 transition-all"
                                >
                                    <FaSquareInstagram />
                                </a>
                            </div>
                        </div>

                        {/* right side content */}
                        <div className="w-full md:w-1/2 text-center md:text-left px-6 flex flex-col justify-center">
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                                Harshit <br /> Agarwal
                            </h1>
                            <p className="text-lg md:text-2xl mb-6 font-semibold">here's who i am & what i do</p>
                            <div className="flex gap-4 mb-8 justify-center md:justify-start">
                                <a
                                    href="https://drive.google.com/file/d/1zOxU4Fbd0cnAWghRLSI2345XTlOnNL_N/view?usp=drivesdk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <button className="px-8 py-2 bg-blue-500 text-white rounded-full hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 transition-all">
                                        RESUME
                                    </button>
                                </a>
                                <a href="/projects">
                                    <button className="px-8 py-2 bg-blue-500 text-white rounded-full hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 transition-all">
                                        PROJECTS
                                    </button>
                                </a>
                            </div>
                            <p className="text-lg text-gray-800 leading-relaxed">
                                Hello, I'm Harshit Agarwal, a passionate Frontend Developer who loves turning creative ideas
                                into beautiful and functional web experiences.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
