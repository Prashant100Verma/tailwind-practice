export function Input({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
        w-full
        rounded-lg
        bg-[#062c4f]
        border border-gray-500
        px-4 py-3
        text-white
        placeholder-gray-400
        focus:outline-none

        focus:ring-teal-400
      "
    />
  );
}
