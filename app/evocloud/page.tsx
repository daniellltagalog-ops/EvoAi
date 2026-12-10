"use client";
import { useState, useRef } from "react";
import Link from "next/link";

type FileItem = { id: number; name: string; size: string; date: string; type: string; icon: string; color: string; folder?: boolean; fav?: boolean; trash?: boolean };

export default function EvoCloud() {
  const [files, setFiles] = useState<FileItem[]>([
    { id: 1, name: "Project_Proposal.pdf", size: "1.2 MB", date: "Oct 12, 2024", type: "PDF", icon: "PDF", color: "bg-[#FF6B6B]" },
    { id: 2, name: "Vacation_Photos.zip", size: "420 MB", date: "Oct 10, 2024", type: "zip", icon: "zip", color: "bg-[#FFB020]" },
    { id: 3, name: "Design_Assets.fig", size: "98 MB", date: "Oct 8, 2024", type: "fig", icon: "◆", color: "bg-gradient-to-br from-[#A78BFA] to-[#3B82F6]" },
    { id: 4, name: "Invoice_Q4.pdf", size: "860 KB", date: "Oct 9, 2024", type: "PDF", icon: "pdf", color: "bg-[#FF6B6B]" },
  ]);
  const [tab, setTab] = useState("Recent");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState("PDF");
  const fileRef = useRef<HTMLInputElement>(null);

  const activeFiles = files.filter((f) => !f.trash);
  const trashFiles = files.filter((f) => f.trash);

  let shown = activeFiles;
  if (tab === "Favorites") shown = activeFiles.filter((f) => f.fav);
  if (tab === "Folders") shown = activeFiles.filter((f) => f.folder);
  if (tab === "Trash") shown = trashFiles;
  if (search.trim()) shown = shown.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  function createFile() {
    if (!newName.trim()) return;
    const isFolder = newType === "Folder";
    const name = isFolder ? newName : newName.includes(".") ? newName : newName + "." + newType.toLowerCase();
    setFiles((f) => [{ id: Date.now(), name, size: isFolder ? "0 files" : "New", date: "Just now", type: isFolder ? "Folder" : newType, icon: isFolder ? "📁" : newType.toLowerCase(), color: isFolder ? "bg-[#3B82F6]" : newType === "PDF" ? "bg-[#FF6B6B]" : newType === "zip" ? "bg-[#FFB020]" : "bg-[#A78BFA]", folder: isFolder }, ...f]);
    setNewName(""); setShowAdd(false); setTab("All Files");
  }

  function toggleFav(id: number) { setFiles((f) => f.map((x) => x.id === id ? { ...x, fav: !x.fav } : x)); }
  function moveTrash(id: number) { setFiles((f) => f.map((x) => x.id === id ? { ...x, trash: true } : x)); }
  function restore(id: number) { setFiles((f) => f.map((x) => x.id === id ? { ...x, trash: false } : x)); }
  function deleteForever(id: number) { setFiles((f) => f.filter((x) => x.id !== id)); }

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans px-4 pt-4 pb-32">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[30px]">☁️</span>
          <p className="text-[28px] font-extrabold bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] bg-clip-text text-transparent">EvoOneGo</p>
        </div>
        <div className="flex items-center gap-3"><span className="text-[22px]">🔔</span><span className="text-[22px]">⚙️</span><div className="w-[36px] h-[36px] bg-white/20 rounded-full flex items-center justify-center">👤</div></div>
      </div>

      <div className="bg-[#1E1E1E] rounded-[18px] px-4 py-3 mt-4 flex items-center gap-2">
        <span className="text-[20px]">🔍</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search files" className="flex-1 bg-transparent outline-none text-white text-[16px] placeholder:text-white/40" />
      </div>

      <div className="bg-[#1E1E1E] rounded-[18px] p-4 mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3"><span className="text-[36px]">☁️</span><div><p className="font-bold text-[18px]">Storage</p><p className="text-white/60 text-[13px]">2.5GB / 15GB used</p></div></div>
        <button onClick={() => alert("Upgrade to 100GB - Coming Soon!")} className="bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-white font-bold px-5 py-2 rounded-full text-[15px]">Upgrade</button>
      </div>
      <div className="w-full h-[12px] bg-[#1E1E1E] rounded-full mt-3"><div className="w-[17%] h-[12px] bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] rounded-full" /></div>

      <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
        {["Recent", "All Files", "Folders", "Favorites", "Trash"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={tab === t ? "bg-black text-white font-bold px-4 py-2 rounded-full text-[14px] shrink-0 border-b-2 border-[#3B82F6]" : "bg-[#2A2A2A] text-white/70 px-4 py-2 rounded-full text-[14px] shrink-0"}>{t} {t === "Trash" && trashFiles.length > 0 ? `(${trashFiles.length})` : ""}</button>
        ))}
      </div>

      {showAdd && (
        <div className="bg-[#1E1E1E] rounded-[18px] p-4 mt-4 space-y-3">
          <p className="font-bold">✨ Create New</p>
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="File / Folder name..." className="w-full bg-[#2A2A2A] rounded-full px-4 py-3 outline-none text-white text-[14px] placeholder:text-white/40" />
          <div className="flex gap-2">{["PDF", "zip", "Folder"].map((t) => (<button key={t} onClick={() => setNewType(t)} className={newType === t ? "bg-[#3B82F6] text-white rounded-full px-4 py-2 text-[13px] font-bold" : "bg-[#2A2A2A] rounded-full px-4 py-2 text-[13px]"}>{t}</button>))}</div>
          <button onClick={createFile} className="w-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-white rounded-full py-3 font-bold text-[14px]">Create Now</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mt-4">
        {shown.map((f) => (
          <div key={f.id} className="bg-[#1E1E1E] rounded-[18px] p-4 relative">
            <div className={`w-[52px] h-[52px] ${f.color} rounded-[10px] flex items-center justify-center font-bold text-white text-[15px]`}>{f.icon}</div>
            <p className="font-bold text-[14px] mt-3 leading-tight break-words">{f.name}</p>
            <p className="text-white/50 text-[12px] mt-1">{f.size} • {f.date}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => toggleFav(f.id)} className="text-[16px]">{f.fav ? "⭐" : "☆"}</button>
              {f.trash ? (
                <>
                  <button onClick={() => restore(f.id)} className="bg-[#2A2A2A] rounded-full px-3 py-1 text-[11px] font-bold">Restore</button>
                  <button onClick={() => deleteForever(f.id)} className="text-[14px]">🗑️</button>
                </>
              ) : (
                <button onClick={() => moveTrash(f.id)} className="text-[14px]">🗑️</button>
              )}
            </div>
          </div>
        ))}
        {shown.length === 0 && <p className="col-span-2 text-center text-white/50 text-[14px] py-10">Walay file diri. Pislita + Upload para mag create.</p>}
      </div>

      <div className="fixed bottom-24 right-4 flex flex-col gap-2 items-end z-10">
        <button onClick={() => setShowAdd(!showAdd)} className="bg-[#2A2A2A] text-white rounded-full px-4 py-2 text-[13px] font-bold border border-white/20">+ Create</button>
        <button onClick={() => fileRef.current?.click()} className="bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-white font-bold px-5 py-3 rounded-full text-[16px] shadow-lg">+ Upload</button>
      </div>
      <input ref={fileRef} type="file" className="hidden" onChange={(e) => { if (e.target.files?.[0]) { const file = e.target.files[0]; setFiles((f) => [{ id: Date.now(), name: file.name, size: (file.size / 1024).toFixed(0) + " KB", date: "Just now", type: "File", icon: "📄", color: "bg-[#3B82F6]" }, ...f]); setTab("All Files"); } }} />

      <div className="fixed bottom-3 left-3 right-3 bg-[#1E1E1E] rounded-[24px] flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-[#3B82F6]"><span className="text-[22px]">🏠</span><span className="text-[12px] font-bold">Home</span></Link>
        <Link href="/services" className="flex flex-col items-center text-white/60"><span className="text-[22px]">▦</span><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-white/60"><span className="text-[22px]">📊</span><span className="text-[12px]">Activity</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-white/60"><span className="text-[22px]">👤</span><span className="text-[12px]">Profile</span></Link>
      </div>
    </div>
  );
}
