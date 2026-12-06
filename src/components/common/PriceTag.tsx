import { formatArs } from "../../lib/format"

export function PriceTag({ priceArs, hidden = false, size = "md" }: { priceArs: number; hidden?: boolean; size?: "md" | "lg" }) {
  return (
    <span
      className={`font-display tracking-wide text-white text-glow-red ${size === "lg" ? "text-4xl" : "text-2xl"}`}
    >
      {hidden ? "Consultar stock" : formatArs(priceArs)}
    </span>
  )
}
