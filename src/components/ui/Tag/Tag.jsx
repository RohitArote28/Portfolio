export default function Tag({ children }) {
  return (
    <span className="inline-block px-3.5 py-1.5 rounded-full border border-white/20 bg-black text-[11px] font-semibold tracking-wide text-white select-none">
      {children}
    </span>
  )
}
