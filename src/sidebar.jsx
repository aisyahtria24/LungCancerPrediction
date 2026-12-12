
import { useNavigate, useLocation } from 'react-router-dom'

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const menuClass = (path) => {
    const active = location.pathname === path

    return `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
      active
        ? 'bg-[#25815E] text-white'
        : 'text-gray-300 hover:bg-[#285044] hover:text-white'
    }`
  }

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-[#183C32] px-5 py-7">

      {/* Logo */}
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#25815E] text-xl font-bold text-white">
          +
        </div>

        <span className="text-2xl font-bold text-white">
          LungCare
        </span>
      </div>

      {/* Menu */}
      <div>
        <p className="mb-4 px-3 text-xs font-bold tracking-widest text-gray-400">
          MENU
        </p>

        <div className="space-y-2">

          {/* Home */}
          <button
            onClick={() => navigate('/')}
            className={menuClass('/')}
          >
            <span>Home</span>
          </button>

          {/* Prediction */}
          <button
            onClick={() => navigate('/prediction')}
            className={menuClass('/prediction')}
          >
            <span>Prediction</span>
          </button>

        </div>
      </div>

      {/* Bottom */}
      <div className="mt-auto border-t border-white/10 pt-6">
        <p className="text-xs leading-6 text-gray-400">
          LungCare
          <br />
          Machine Learning Prediction System
        </p>
      </div>

    </aside>
  )
}

export default Sidebar
