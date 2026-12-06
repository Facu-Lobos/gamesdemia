import { normalize } from "../lib/search"
import type { Game } from "./types"

// Los más llamativos del stock actual (lista_proveedor.txt): rearmar en cada actualización de la lista.
// Se matchea por substring normalizado; si ninguna coincide, esa entrada simplemente no aparece.
// Juegos fijos al principio de destacados (por id), en este orden.
const PINNED_IDS = ["gta-6-standard", "gta-6-ultimate", "ea-sports-fc-27-espanol-latino"]

const FEATURED_KEYWORDS = [
  "dying light: the beast",
  "red dead redemption 2: ultimate",
  "final fantasy vii rebirth",
  "dragon ball: sparking",
  "tekken 8",
  "lies of p",
  "mortal kombat 1: definitive",
  "forza horizon 5",
  "call of duty: modern warfare iii",
  "hogwarts legacy",
  "like a dragon: infinite wealth",
  "assassins creed valhalla ragn",
  "assassins creed mirage",
  "demon slayer",
  "ninja gaiden 4",
  "kakarot - master",
  "persona 5 royal",
  "wwe 2k26 monday",
  "star wars jedi: survivor",
  "final fantasy xvi",
  "sonic racing: crossworlds",
  "grand theft auto v",
  "street fighter 6",
  "avatar: frontiers",
  "cronos",
  "yakuza kiwami",
  "dead space",
  "sniper elite 5",
]

export function getFeaturedGames(games: Game[]): Game[] {
  const featured: Game[] = []
  const seen = new Set<string>()

  for (const id of PINNED_IDS) {
    const match = games.find((game) => game.id === id)
    if (match) {
      featured.push(match)
      seen.add(match.id)
    }
  }

  for (const keyword of FEATURED_KEYWORDS) {
    const match = games.find((game) => !seen.has(game.id) && normalize(game.title).includes(keyword))
    if (match) {
      featured.push(match)
      seen.add(match.id)
    }
  }

  return featured
}
