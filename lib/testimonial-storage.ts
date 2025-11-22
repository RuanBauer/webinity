export interface Testimonial {
  id: string
  firstName: string
  lastName: string
  comment: string
  rating: number
  createdAt: number
}

const STORAGE_KEY = "webinity_testimonials"

export function getTestimonials(): Testimonial[] {
  if (typeof window === "undefined") return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    const testimonials = data ? JSON.parse(data) : []
    return testimonials.sort((a: Testimonial, b: Testimonial) => b.createdAt - a.createdAt)
  } catch (error) {
    console.error("Error reading testimonials:", error)
    return []
  }
}

export function addTestimonial(testimonial: Omit<Testimonial, "id" | "createdAt">): Testimonial {
  const testimonials = getTestimonials()
  const newTestimonial: Testimonial = {
    ...testimonial,
    id: Date.now().toString(),
    createdAt: Date.now(),
  }

  testimonials.push(newTestimonial)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(testimonials))

  return newTestimonial
}

export function deleteTestimonial(id: string): void {
  const testimonials = getTestimonials()
  const filtered = testimonials.filter((item) => item.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}
