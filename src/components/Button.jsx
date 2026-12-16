// Το Button του μαθήματος (react-vs), με την ίδια διεπαφή: onClick, label, addClass, disabled.
// Μόνη αλλαγή: μικρότερο και χωρίς σταθερό πλάτος, για να χωράει μέσα σε κάρτα.
const Button = ({
  onClick,
  label,
  addClass = "",
  disabled = false,
  type = "button",
}) => {
  return (
    <button
      type={type}
      className={"disabled:bg-gray-400 disabled:cursor-not-allowed bg-blue-600 text-white text-sm px-4 py-2 rounded border border-transparent hover:bg-white hover:text-blue-600 hover:border-blue-600 cursor-pointer " + addClass}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default Button
