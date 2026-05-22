"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Shield, Users, GraduationCap, Briefcase } from "lucide-react";
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "@/lib/firebase";

export default function Home() {

  const router = useRouter();

  const [showRoles, setShowRoles] = useState(false);

  const handleGoogleLogin = async () => {

  try {

    const result = await signInWithPopup(auth, provider);

    localStorage.setItem(
      "ominraUser",
      result.user.displayName || "OMINRA User"
    );

    setShowRoles(true);

  } catch (error) {

    console.error(error);

  }

};

  const roles = [
    "Founder",
    "Co-Founder",
    "CXO",
    "OMINRA Staff",
    "Client",
    "Professor",
    "Mentor",
    "Cybersecurity Learner",
    "Student",
    "SOC Analyst"
  ];

  return (

    <main className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* Luxury Background */}
      <div className="absolute top-[-250px] left-[-250px] w-[700px] h-[700px] bg-green-500/20 blur-[180px]" />

      <div className="absolute bottom-[-300px] right-[-300px] w-[700px] h-[700px] bg-emerald-400/10 blur-[180px]" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-zinc-800 flex items-center justify-between px-8 py-5">

        <div className="flex items-center gap-4">

          <Image
            src="/logo.jpg"
            alt="OMINRA"
            width={55}
            height={55}
            className="rounded-2xl"
          />

          <div>

            <h1 className="text-3xl font-black tracking-wide text-green-500">
              OMINRA
            </h1>

            <p className="text-xs text-zinc-500 tracking-[4px] uppercase">
              Cybersecurity Ecosystem
            </p>

          </div>

        </div>

        <button
          onClick={handleGoogleLogin}
          className="bg-green-600 hover:bg-green-700 px-7 py-3 rounded-2xl font-bold transition shadow-2xl shadow-green-500/20"
        >
          Access OMINRA Network
        </button>

      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32">

        <div className="relative max-w-6xl backdrop-blur-2xl bg-white/5 border border-zinc-800 rounded-[40px] p-16 shadow-2xl">

          <div className="flex justify-center mb-8">
            <Shield className="text-green-500" size={70} />
          </div>

          <h1 className="text-7xl md:text-8xl font-black text-green-500 mb-8 tracking-tight">
            OMINRA
          </h1>

          <p className="text-2xl text-zinc-300 leading-relaxed max-w-4xl mx-auto mb-12">

            Building a next-generation cybersecurity innovation ecosystem
            connecting founders, researchers, SOC analysts, educators,
            students and security leaders across India.

          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <button
              onClick={() => router.push("/dashboard")}
              className="bg-green-600 hover:bg-green-700 px-10 py-5 rounded-2xl text-xl font-bold transition shadow-2xl shadow-green-500/30"
            >
              Explore Community
            </button>

            <button
              onClick={() => router.push("/academy")}
              className="border border-green-500 hover:bg-zinc-900 px-10 py-5 rounded-2xl text-xl font-bold transition"
            >
              Explore Academy
            </button>

          </div>

        </div>

      </section>

      {/* Ecosystem */}
      <section className="px-8 pb-28">

        <h2 className="text-5xl font-black text-center mb-16">
          OMINRA Ecosystem
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">

          {[
            {
              title: "Innovation",
              desc: "Cybersecurity MVPs, research and product ecosystems.",
              icon: <Shield className="text-green-500" size={40} />
            },
            {
              title: "Community",
              desc: "Professional cybersecurity collaboration and networking.",
              icon: <Users className="text-green-500" size={40} />
            },
            {
              title: "Academy",
              desc: "Learning, mentoring and cybersecurity education.",
              icon: <GraduationCap className="text-green-500" size={40} />
            },
            {
              title: "Leadership",
              desc: "Founder, CXO and strategic security collaboration.",
              icon: <Briefcase className="text-green-500" size={40} />
            }
          ].map((item) => (

            <div
              key={item.title}
              className="bg-white/5 border border-zinc-800 rounded-3xl p-8 backdrop-blur-xl hover:border-green-500 transition hover:scale-[1.02]"
            >

              <div className="mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-green-500 mb-4">
                {item.title}
              </h3>

              <p className="text-zinc-400 leading-relaxed">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Role Selection */}
      {showRoles && (

        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center px-4">

          <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 w-full max-w-3xl shadow-2xl">

            <h2 className="text-4xl font-black text-center text-green-500 mb-4">
              Access OMINRA Network
            </h2>

            <p className="text-center text-zinc-400 mb-10">
              Select your professional role to continue.
            </p>

            <div className="grid md:grid-cols-2 gap-4">

              {roles.map((role) => (

                <button
                  key={role}
                  onClick={() => {

                    localStorage.setItem("ominraRole", role);

                    setShowRoles(false);

                    router.push("/community");

                  }}
                  className="bg-zinc-900 hover:bg-green-600 border border-zinc-800 transition rounded-2xl py-5 text-lg font-semibold"
                >
                  {role}
                </button>

              ))}

            </div>

            <button
              onClick={() => setShowRoles(false)}
              className="mt-8 w-full border border-red-500 hover:bg-red-600 transition py-4 rounded-2xl font-bold"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </main>

  );
}