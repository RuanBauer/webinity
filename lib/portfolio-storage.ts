export interface PortfolioItem {
  id: string
  title: string
  description: string
  imageUrl: string
  link: string
  createdAt: number
}

const STORAGE_KEY = "webinity_portfolio"

export function getPortfolioItems(): PortfolioItem[] {
  if (typeof window === "undefined") return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Error reading portfolio items:", error)
    return []
  }
}

export function addPortfolioItem(item: Omit<PortfolioItem, "id" | "createdAt">): PortfolioItem {
  const items = getPortfolioItems()
  const newItem: PortfolioItem = {
    ...item,
    id: Date.now().toString(),
    createdAt: Date.now(),
  }

  items.push(newItem)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))

  return newItem
}

export function deletePortfolioItem(id: string): void {
  const items = getPortfolioItems()
  const filtered = items.filter((item) => item.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}
