# Watchlist 🎬📚

Μικρή εφαρμογή React: ταινίες και βιβλία που θέλω να δω ή να διαβάσω.
Μία σελίδα, χωρίς backend. Τα αρχικά δεδομένα έρχονται από το `src/data.json`.

## Τι κάνει

- προσθήκη ταινίας ή βιβλίου
- τσεκάρισμα ως «ολοκληρώθηκε», με μπάρα προόδου
- βαθμολογία 1–5 αστέρια για ό,τι έχει ολοκληρωθεί
- διαγραφή
- φίλτρα: Όλα / Εκκρεμούν / Ολοκληρώθηκαν, και Ταινίες / Βιβλία
- η λίστα μένει μετά από ανανέωση της σελίδας (`localStorage`)
- ο τίτλος της καρτέλας δείχνει πόσα εκκρεμούν

## Components

| component | ρόλος | props |
| --- | --- | --- |
| `App` | κρατά το state και τις ενέργειες | — |
| `Header` | τίτλος και μπάρα προόδου | `total`, `done` |
| `AddItemForm` | φόρμα προσθήκης | `onAdd` |
| `FilterBar` | τα δύο φίλτρα | `status`, `onStatusChange`, `type`, `onTypeChange` |
| `ItemList` | η λίστα | `items`, `onToggle`, `onRemove`, `onRate` |
| `ItemCard` | μία γραμμή της λίστας | `item`, `onToggle`, `onRemove`, `onRate` |
| `Button` | κοινό κουμπί | `label`, `onClick`, `addClass`, `disabled` |

## Hooks

- **`useState`**: η λίστα (`items`) και τα δύο φίλτρα στο `App`, ο τίτλος και ο τύπος στη φόρμα.
- **`useEffect`** (δύο φορές στο `App`): αποθηκεύει τη λίστα στο `localStorage` όταν αλλάζει,
  και ενημερώνει το `document.title` όταν αλλάζει το πλήθος των εκκρεμών.
- **`useRef`**: στη φόρμα, ξαναδίνει focus στο πεδίο τίτλου μετά την προσθήκη.

## Εκτέλεση

```bash
npm install
npm run dev
```

Stack: React 19, Vite 7, Tailwind CSS 4.
