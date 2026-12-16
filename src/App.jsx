import { useEffect, useState } from "react"
import data from "./data.json"
import Header from "./components/Header.jsx"
import AddItemForm from "./components/AddItemForm.jsx"
import FilterBar from "./components/FilterBar.jsx"
import ItemList from "./components/ItemList.jsx"
import Button from "./components/Button.jsx"

const STORAGE_KEY = "watchlist-items"

// Αν έχουμε αποθηκεύσει λίστα στον browser, ξεκινάμε από αυτήν· αλλιώς από το data.json.
const loadItems = () => {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : data
}

function App() {
  // useState με συνάρτηση: το localStorage διαβάζεται μία φορά, στο πρώτο render.
  const [items, setItems] = useState(loadItems)
  const [status, setStatus] = useState("all")
  const [type, setType] = useState("all")

  // useEffect #1: σε κάθε αλλαγή της λίστας, την αποθηκεύουμε,
  // ώστε να μείνει μετά από ανανέωση της σελίδας.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const doneCount = items.filter((item) => item.done).length
  const remaining = items.length - doneCount

  // useEffect #2: ο τίτλος της καρτέλας του browser δείχνει πόσα εκκρεμούν.
  useEffect(() => {
    document.title = remaining > 0 ? `Watchlist (${remaining})` : "Watchlist ✔"
  }, [remaining])

  // Το state δεν αλλάζει ποτέ επί τόπου: κάθε φορά φτιάχνουμε ΝΕΟ πίνακα.
  const addItem = (title, itemType) => {
    const newItem = {
      id: Date.now(),
      title,
      type: itemType,
      year: null,
      done: false,
      rating: 0,
    }
    setItems([newItem, ...items])
  }

  const toggleDone = (id) => {
    setItems(items.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const rateItem = (id, rating) => {
    setItems(items.map((item) =>
      item.id === id ? { ...item, rating } : item
    ))
  }

  // Τα φίλτρα δεν αποθηκεύονται ως ξεχωριστό state: η ορατή λίστα βγαίνει από τα items.
  const visibleItems = items.filter((item) => {
    if (status === "todo" && item.done) return false
    if (status === "done" && !item.done) return false
    if (type !== "all" && item.type !== type) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <main className="max-w-2xl mx-auto bg-white rounded-lg shadow">
        <Header total={items.length} done={doneCount} />
        <AddItemForm onAdd={addItem} />
        <FilterBar
          status={status}
          onStatusChange={setStatus}
          type={type}
          onTypeChange={setType}
        />
        <ItemList
          items={visibleItems}
          onToggle={toggleDone}
          onRemove={removeItem}
          onRate={rateItem}
        />
      </main>

      <div className="text-center mt-4">
        <Button
          label="Επαναφορά αρχικής λίστας"
          onClick={() => setItems(data)}
          addClass="bg-cf-gray hover:text-cf-gray hover:border-cf-gray"
        />
      </div>
    </div>
  )
}

export default App
