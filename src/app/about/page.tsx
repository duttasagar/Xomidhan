'use client'

import React from "react";
import Image from "next/image";
import Link from "next/link";

const About = () => {
  return (
    <div className="bg-gray-50 "  id="about">

      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Career Counselling for Assam
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Get expert guidance, explore career options, and connect with mentors to shape your future.
          </p>

        </div>
      </section>


      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
            A Cursory View Of Our Charter
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-blue-600">
                One step at a time
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed text-justify">
                We have come to a consensus to flag off Xomidhan with Career Counselling (please scroll down for details).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-blue-600">
                You have a plan? Let’s make it happen!
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed text-justify">
                While, we will focus on Careers as of now, we will remain open to proposals to join/initiate other ventures as long as it they are plausible (considering our geographical/time limitations).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-blue-600">
                It isn't about a community
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed text-justify">
                When we refer to Assam or the Assamese, please remember it essentially includes all residents of that state and not the Assamese community in particular[as a matter of fact,the idea for our Org, was seeded by a Bengali resident of Nogaon]. So all are invited to send in your queries or join our panel of Career Counsellors(as applicable). Even non-residents of Assam,willing to extend a helping hand to our cause,are most welcome
              </p>
            </div>

          </div>
        </div>
      </section>



      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Be one of us
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Do you have a good understanding of your career domain? Good enough to provide professional guidance to aspirants?
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              If yes, why don’t you register yourself as a Career Counsellor with us? Only when Xomidhan receives a query related to your specific area of expertise, you will be required to respond. You can even don the role of a Mentor and guide a Mentee in his/her career.
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              If you do not want to become either of the two, you can still join us by simply being a part of our think tank or help us with your time or resources.
            </p>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/be_one.jpg"
              alt="Career Illustration"
              width={400}
              height={300}
              className="rounded-xl"
            />
          </div>

        </div>

        <div className="max-w-4xl mx-auto mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Not brain-drain, but brain-chain
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Our network of Career Counsellors from different parts of the world can provide authentic, even first-hand information for students and careerists. But that should not be misinterpreted as promoting brain-drain. We only want to help people realize their true potential.
          </p>
        </div>

      </section>




      {/* ================= CAREER COUNSELLING SECTION ================= */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-10">
            Career Counselling
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-blue-800 p-6 rounded-xl">
              Confused regarding which course to opt for or which institute to head to?
            </div>

            <div className="bg-blue-800 p-6 rounded-xl">
              Want to explore career options in various sectors in Assam or out of Assam?
            </div>

            <div className="bg-blue-800 p-6 rounded-xl">
              Require a mentor in your field to guide you to become more successful in life?
            </div>

          </div>


        </div>
      </section>

      {/* ================= DETAILED COUNSELLING INFO ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            We're Just a Form Away...
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6 text-justify">
            The above are only a few instances and every person has his/her unique issue. Share your career related problems with us, and we will give you the best solution we can. For example, if someone wants to crack the IIMs or the IITs, the most obvious suggestion he might get is that "Sit for CAT/JEE, perform well and that will be your ticket to those institutes". While that is not incorrect, what the aspirant also needs to be tipped about is "go back to primary school, pick up the Tables (Neota). Pick the art of mental calculations from the vendors in the market. Read and speak in English as much as possible (must for CAT exam)" and so on.
          </p>

          <h3 className="text-2xl font-semibold text-blue-600 mb-4">
            Who Will Counsel?
          </h3>

          <p className="text-gray-600 leading-relaxed mb-6 text-justify">
            We have a team of counsellors empanelled with us-Subject Matter Experts from multidisciplinary streams like engineering, design, media, economics, public relations, medicine et al. They constitute professionals from prestigious organizations, successful entrepreneurs, academicians doing noteworthy research, to name a few.
          </p>

          <p className="text-gray-600 leading-relaxed text-justify">
            If you want our help or guidance, here is a quick  <Link
              href="/contact"
              className="text-blue-600 font-semibold hover:underline"
            >
              form
            </Link>{" "} for you. Please feel free to share the correct details, so that we can revert back (within five working days at the max) with a solution customised to suit your case.
          </p>

        </div>
      </section>




      <section className="bg-blue-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Shape Your Career?
        </h2>
        <p className="mb-6">
          Join Xomidhan today and take the first step towards success.
        </p>
      </section>

    </div>
  );
}

export default About