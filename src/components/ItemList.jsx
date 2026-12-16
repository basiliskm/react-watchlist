import ItemCard from "./ItemCard"

const ItemList = ({ items, onToggle, onRemove, onRate }) => {
  if (items.length === 0) {
    return <p className="px-6 py-8 text-center text-gray-500">Δεν υπάρχει τίποτα εδώ.</p>
  }

  return (
    <ul>
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onToggle={onToggle}
          onRemove={onRemove}
          onRate={onRate}
        />
      ))}
    </ul>
  )
}

export default ItemList
