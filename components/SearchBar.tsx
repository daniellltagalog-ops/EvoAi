// components/SearchBar.tsx - pangita sa Grocery
export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search grocery..."
      className="w-full bg-white rounded-full px-4 py-3 border"
    />
  );
}