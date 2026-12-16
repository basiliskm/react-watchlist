const Header = ({ total, done }) => {
  // Το ποσοστό βγαίνει από τα props: το Header δεν κρατά δικό του state.
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <header className="bg-cf-dark-red text-white rounded-t-lg px-6 py-5">
      <h1 className="text-3xl font-bold">🎬 Watchlist 📚</h1>
      <p className="mt-1 text-sm opacity-90">
        Ταινίες και βιβλία που θέλω να δω ή να διαβάσω
      </p>

      <div className="mt-4">
        <div className="flex justify-between text-sm mb-1">
          <span>{done} από {total} ολοκληρώθηκαν</span>
          <span>{percent}%</span>
        </div>
        <div className="h-2 bg-white/30 rounded">
          <div
            className="h-2 bg-white rounded transition-all"
            style={{ width: percent + "%" }}
          />
        </div>
      </div>
    </header>
  )
}

export default Header
