import React from "react";
import Image from "next/image";

const Hero
 = () => {
    return (

        <section className="bg-gradient-to-b from-gray-50 to-white py-16 px-6 md:px-16">
            {/* <div className="flex justify-center mb-10">
            </div>            */}
             <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10">

                <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight font-30px">
                        Providing <span className="text-blue-600">Answers.</span>
                    </h1>

                    <h2 className="text-4xl md:text-5xl font-bold text-grey-900 mt-2 font-30px">
                        <span className="text-blue-600">Empowering</span> Assam.
                    </h2>


                    <p className="mt-6 text-gray-600 text-lg leading-relaxed text-justify">
                        <b>Xomidhan</b> (as per the Assamese dictionary) means uttar,an answer, a reply. As such, our mission is to provide a solution to the issues at hand. It could be a very small step towards solving the bigger problems that plague our state. But we want to make an effort,begin somewhere.
                    </p>


                    <div className="mt-8 flex flex-wrap gap-4">

                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition duration-300">
                                       <a href={process.env.NEXT_PUBLIC_FORM_LINK} target="_blank">Join Xomidhan</a>

                        </button>
                    </div>
                </div>


                {/* Right Image */}
                <div className="flex justify-center">
                    <Image
                        src="/img1.jpg"
                        alt="People discussing ideas"
                        width={500}
                        height={100}
                    // className="w-full max-w-md"
                    //  className="h-150 w-200 "
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero
;