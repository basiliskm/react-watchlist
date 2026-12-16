import Button from "./Button"

const ItemCard = ({ item, onToggle, onRemove, onRate }) => {
  return (
    <li className="flex items-center gap-3 px-6 py-3 border-b last:border-b-0">
      <input
        type="checkbox"
        checked={item.done}
        onChange={() => onToggle(item.id)}
        className="w-5 h-5 accent-cf-dark-red cursor-pointer"
      />

      <div className="flex-1">
        <p className={item.done ? "line-through text-gray-400" : "font-medium"}>
          {item.type === "movie" ? "🎬" : "📚"} {item.title}
        </p>
        {item.year && <p className="text-xs text-gray-500">{item.year}</p>}
      </div>

      {/* Τα αστέρια φαίνονται μόνο όταν έχει ολοκληρωθεί: βαθμολογείς ό,τι είδες/διάβασες. */}
      {item.done && (
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => onRate(item.id, star)}
              className={"text-xl cursor-pointer " + (star <= item.rating ? "text-yellow-500" : "text-gray-300")}
              title={star + " αστέρια"}
            >
              ★
            </button>
          ))}
        </div>
      )}

      <Button
        label="Διαγραφή"
        onClick={() => onRemove(item.id)}
        addClass="bg-cf-dark-red hover:text-cf-dark-red hover:border-cf-dark-red"
      />
    </li>
  )
}

export default ItemCard
