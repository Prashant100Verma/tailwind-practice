export function Button({ text, disabled, onClick }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`
        w-full py-3 rounded-lg font-semibold transition
        ${
          disabled
            ? "bg-gray-500 text-gray-300 cursor-not-allowed"
            : "bg-emerald-400 text-black hover:bg-emerald-500"
        }
      `}
    >
     Continue
    </button>
  );
}
