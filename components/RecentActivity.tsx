// components/RecentActivity.tsx - See All
export default function RecentActivity({
  list,
}: {
  list: { type: string; amount: number; date: string }[];
}) {
  return (
    <div className="mt-6">
      <div className="flex justify-between items-center">
        <h2 className="text-[22px] font-bold text-white">Recent Activity</h2>
        <button className="text-[#00D68F] text-sm font-medium">See All</button>
      </div>

      {list.length === 0 ? (
        <p className="text-gray-400 text-sm mt-2">Wala pa.</p>
      ) : (
        <div className="flex flex-col gap-3 mt-3">
          {list.map((item, i) => (
            <div
              key={i}
              className="bg-white text-black rounded-[16px] p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-bold">{item.type}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
              <p
                className={`font-bold ${
                  item.type === "Cash In" ? "text-[#00B686]" : "text-red-500"
                }`}
              >
                {item.type === "Cash In" ? "+" : "-"}₱{item.amount.toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}