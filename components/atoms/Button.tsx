// Button atom - a simple reusable button component

type ButtonProps = {
  label: string;
  onClick: () => void;
  active?: boolean; // used to highlight the currently selected chart type
};

export default function Button({ label, onClick, active }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors
        ${active
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
    >
      {label}
    </button>
  );
}
