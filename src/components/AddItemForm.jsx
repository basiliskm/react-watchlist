import { useRef, useState } from "react"
import Button from "./Button"

const AddItemForm = ({ onAdd }) => {
  const [title, setTitle] = useState("")
  const [type, setType] = useState("movie")

  // useRef: δείχνει στο <input>, για να ξαναπάρει το focus μετά την προσθήκη.
  // Δεν προκαλεί νέο render, όπως θα έκανε ένα state.
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() === "") return

    onAdd(title.trim(), type)
    setTitle("")
    inputRef.current.focus()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 px-6 py-4 border-b">
      <input
        ref={inputRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Τίτλος..."
        className="flex-1 min-w-[180px] border rounded px-3 py-2"
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border rounded px-3 py-2"
      >
        <option value="movie">🎬 Ταινία</option>
        <option value="book">📚 Βιβλίο</option>
      </select>

      <Button type="submit" label="Προσθήκη" disabled={title.trim() === ""} />
    </form>
  )
}

export default AddItemForm
