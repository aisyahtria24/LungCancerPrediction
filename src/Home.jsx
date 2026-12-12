
import { useNavigate } from 'react-router-dom'
import Sidebar from "./sidebar";

function Home() {
  // Membuat fungsi untuk berpindah halaman
  const navigate = useNavigate()

  return (
  <div className="min-h-screen bg-[#F7FAF8] text-[#183C32]">

    <Sidebar />

    <main className="ml-64">
     <div className="min-h-screen bg-[#F7FAF8] text-[#183C32]">

      {/* Navbar */}
<nav className="flex h-20 items-center justify-between bg-white px-6 md:px-20">

  <div className="flex items-center gap-3">
    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#1D6B50] text-xl font-bold text-white">
      +
    </div>
    <span className="text-2xl font-bold">LungCare</span>
  </div>

  <div className="hidden items-center gap-10 text-sm text-gray-600 md:flex">



  </div>

  <button
    onClick={() => navigate('/prediction')}
    className="rounded-lg bg-[#1D6B50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15543E]"
  >
    Get Started
  </button>

</nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex min-h-[570px] flex-col items-center justify-between gap-14 bg-gradient-to-r from-[#EDF6F0] to-white px-8 py-20 md:flex-row md:px-32"
      >

        <div className="max-w-xl">

          <span className="text-xs font-bold tracking-[3px] text-[#25815E]">
            LUNG CANCER PREDICTION SYSTEM
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Understand Your Health,
            <span className="text-[#25815E]">
              {" "}Start With Awareness.
            </span>
          </h1>

          <p className="mt-6 text-base leading-8 text-gray-500">
            A machine learning-based system that uses
            Random Forest to predict lung cancer
            classifications based on user health data.
          </p>

          <button
            onClick={() => navigate('/prediction')}
            className="mt-8 inline-block rounded-lg bg-[#1D6B50] px-7 py-4 font-semibold text-white transition hover:bg-[#15543E]"
          >
            Start Prediction →
          </button>

        </div>

        {/* Hero Card */}
        <div className="w-full max-w-sm rounded-3xl bg-white p-10 text-center shadow-xl shadow-green-900/10">

          <div className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full bg-[#E4F3E9] text-5xl text-[#25815E]">
            ✚
          </div>

          <h3 className="text-2xl font-bold">
            Lung Health
          </h3>

          <p className="mt-4 leading-7 text-gray-500">
            Early awareness through data-driven prediction.
          </p>

          <div className="my-7 h-px bg-gray-100"></div>

          <span className="text-sm font-semibold text-[#25815E]">
            Random Forest Algorithm
          </span>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#183C32] px- py-7 text-center text-sm text-white">
        © 2026 LungCare. Machine Learning Prediction System.
      </footer>

    </div>
    </main>

  </div>
)
}
export default Home
