"use client";

export default function AcademyPage() {

  return (

    <main className="min-h-screen bg-[#050505] text-white p-10">

      <div className="rounded-[40px] border border-zinc-800 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 p-12 mb-10 relative overflow-hidden">

        <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-green-500/10 blur-[120px]" />

        <h1 className="text-6xl font-black text-green-500 mb-6">
          OMINRA Academy
        </h1>

        <p className="text-zinc-300 text-xl max-w-4xl leading-relaxed">

          Premium cybersecurity learning ecosystem
          for SOC analysts, researchers, students,
          founders and cybersecurity professionals.

        </p>

      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {[
          "SOC Analyst Fundamentals",
          "Cybersecurity Research",
          "Threat Intelligence",
          "Incident Response",
          "Cloud Security",
          "AI In Cybersecurity"
        ].map((course) => (

          <div
            key={course}
            className="bg-zinc-950 border border-zinc-800 rounded-[35px] overflow-hidden"
          >

            <div className="h-[220px] bg-black flex items-center justify-center">

              <p className="text-zinc-600">
                Video Preview
              </p>

            </div>

            <div className="p-6">

              <h2 className="text-2xl font-black text-green-500 mb-3">
                {course}
              </h2>

              <button className="bg-green-600 hover:bg-green-700 transition px-6 py-3 rounded-2xl font-bold">
                Watch Session
              </button>

            </div>

          </div>

        ))}

      </div>

    </main>

  );

}