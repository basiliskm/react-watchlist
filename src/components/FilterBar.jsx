const STATUS_OPTIONS = [
  { value: "all", label: "Όλα" },
  { value: "todo", label: "Εκκρεμούν" },
  { value: "done", label: "Ολοκληρώθηκαν" },
]

const TYPE_OPTIONS = [
  { value: "all", label: "Όλα" },
  { value: "movie", label: "🎬 Ταινίες" },
  { value: "book", label: "📚 Βιβλία" },
]

// Μικρό εσωτερικό component: μια ομάδα κουμπιών όπου ένα είναι επιλεγμένο.
const ToggleGroup = ({ options, selected, onChange }) => {
  return (
    <div className="flex rounded border overflow-hidden">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={
            "px-3 py-1 text-sm cursor-pointer " +
            (selected === option.value
              ? "bg-cf-gray text-white"
              : "bg-white hover:bg-gray-100")
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

const FilterBar = ({ status, onStatusChange, type, onTypeChange }) => {
  return (
    <div className="flex flex-wrap justify-between gap-2 px-6 py-3 bg-gray-50 border-b">
      <ToggleGroup options={STATUS_OPTIONS} selected={status} onChange={onStatusChange} />
      <ToggleGroup options={TYPE_OPTIONS} selected={type} onChange={onTypeChange} />
    </div>
  )
}

export default FilterBar
