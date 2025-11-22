"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import { getPortfolioItems, type PortfolioItem } from "@/lib/portfolio-storage"

export function PortfolioGallery() {
  const [items, setItems] = useState<PortfolioItem[]>([])

  useEffect(() => {
    setItems(getPortfolioItems())
  }, [])

  if (items.length === 0) {
    return (
      <div className="text-center py-12 sm:py-16">
        <p className="text-base sm:text-lg text-slate-600 px-4">
          Nenhum projeto disponível no momento. Use o painel admin para adicionar projetos.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {items.map((item) => (
        <a key={item.id} href={item.link} target="_blank" rel="noopener noreferrer" className="group block">
          <Card className="overflow-hidden transition-all hover:shadow-xl hover:shadow-blue-600/10 hover:scale-[1.02] border-slate-200 bg-white">
            <div className="relative aspect-video bg-slate-100 overflow-hidden">
              <Image
                src={item.imageUrl || "/placeholder.svg"}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-blue-600/90 to-blue-600/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <span>Visitar site</span>
                  <ExternalLink className="w-5 h-5" />
                </div>
              </div>
            </div>
            <CardContent className="p-4 sm:p-6">
              <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              {item.description && (
                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{item.description}</p>
              )}
            </CardContent>
          </Card>
        </a>
      ))}
    </div>
  )
}
