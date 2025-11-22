export interface Settings {
  whatsappNumber: string
  instagram: string
  email: string
  location: string
}

const STORAGE_KEY = "webinity_settings"

const DEFAULT_SETTINGS: Settings = {
  whatsappNumber: "(48) 996523284",
  instagram: "",
  email: "",
  location: "",
}

export function getSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS
  } catch (error) {
    console.error("Error reading settings:", error)
    return DEFAULT_SETTINGS
  }
}

export function updateSettings(settings: Settings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}
