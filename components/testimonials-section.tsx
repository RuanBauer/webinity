"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, ChevronRight } from "lucide-react"
import { addTestimonial, getTestimonials, type Testimonial } from "@/lib/testimonial-storage"
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(getTestimonials())
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [comment, setComment] = useState("")
  const [rating, setRating] = useState(5)
  const [showAll, setShowAll] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!firstName || !lastName || !comment) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos",
        variant: "destructive",
      })
      return
    }

    addTestimonial({ firstName, lastName, comment, rating })
    setTestimonials(getTestimonials())

    setFirstName("")
    setLastName("")
    setComment("")
    setRating(5)
    setDialogOpen(false)

    toast({
      title: "Obrigado!",
      description: "Sua avaliação foi enviada com sucesso",
    })
  }

  const displayedTestimonials = showAll ? testimonials : testimonials.slice(0, 3)

  return (
    <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">
          O que dizem nossos clientes
        </h2>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-4 sm:mb-6">
          Veja o feedback de clientes satisfeitos com nossos serviços de desenvolvimento web.
        </p>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">Deixar uma avaliação</Button>
          </DialogTrigger>
          <DialogContent className="max-w-md mx-4">
            <DialogHeader>
              <DialogTitle>Deixe sua avaliação</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nome *</Label>
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="João"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Sobrenome *</Label>
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Silva"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Avaliação *</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comment">Comentário *</Label>
                <Textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Conte sobre sua experiência..."
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Enviar Avaliação
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {testimonials.length === 0 ? (
        <Card>
          <CardContent className="py-12 sm:py-16 text-center">
            <p className="text-slate-600">Seja o primeiro a deixar uma avaliação!</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {displayedTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-slate-200">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-4 leading-relaxed">{testimonial.comment}</p>
                  <div className="border-t border-slate-200 pt-4">
                    <p className="font-semibold text-slate-900">
                      {testimonial.firstName} {testimonial.lastName}
                    </p>
                    <p className="text-sm text-slate-500">
                      {new Date(testimonial.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {testimonials.length > 3 && !showAll && (
            <div className="text-center">
              <Button onClick={() => setShowAll(true)} variant="outline" className="gap-2 w-full sm:w-auto">
                Ver todas as avaliações
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
