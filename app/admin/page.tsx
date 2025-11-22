"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Plus, Trash2, ExternalLink, LogOut, Settings, MessageSquare, Star } from "lucide-react"
import { addPortfolioItem, getPortfolioItems, deletePortfolioItem, type PortfolioItem } from "@/lib/portfolio-storage"
import { getTestimonials, deleteTestimonial, type Testimonial } from "@/lib/testimonial-storage"
import { getSettings, updateSettings } from "@/lib/settings-storage"
import { useToast } from "@/hooks/use-toast"

const ADMIN_PASSWORD = "Davidbauer2008@"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [items, setItems] = useState<PortfolioItem[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [settings, setSettingsState] = useState({
    whatsappNumber: "(48) 996523284",
    instagram: "",
    email: "",
    location: "",
  })

  // Portfolio form state
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [link, setLink] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)

  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    const auth = sessionStorage.getItem("webinity_admin_auth")
    if (auth === "true") {
      setIsAuthenticated(true)
      loadData()
    }
  }, [])

  const loadData = () => {
    setItems(getPortfolioItems())
    setTestimonials(getTestimonials())
    setSettingsState(getSettings())
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("webinity_admin_auth", "true")
      setIsAuthenticated(true)
      loadData()
      toast({
        title: "Bem-vindo!",
        description: "Login realizado com sucesso",
      })
    } else {
      toast({
        title: "Erro",
        description: "Senha incorreta",
        variant: "destructive",
      })
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem("webinity_admin_auth")
    setIsAuthenticated(false)
    setPassword("")
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImageUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !imageUrl || !link) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive",
      })
      return
    }

    addPortfolioItem({ title, description, imageUrl, link })
    setItems(getPortfolioItems())

    setTitle("")
    setDescription("")
    setImageUrl("")
    setLink("")
    setImageFile(null)

    toast({
      title: "Sucesso!",
      description: "Projeto adicionado ao portfólio",
    })
  }

  const handleDelete = (id: string) => {
    deletePortfolioItem(id)
    setItems(getPortfolioItems())
    toast({
      title: "Removido",
      description: "Projeto removido do portfólio",
    })
  }

  const handleDeleteTestimonial = (id: string) => {
    deleteTestimonial(id)
    setTestimonials(getTestimonials())
    toast({
      title: "Removido",
      description: "Avaliação removida",
    })
  }

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateSettings(settings)
    toast({
      title: "Sucesso!",
      description: "Configurações atualizadas",
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 flex items-center justify-center px-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Image
                src="/images/chatgpt-20image-2022-20de-20nov.png"
                alt="Webinity"
                width={60}
                height={60}
                className="w-15 h-15"
              />
            </div>
            <CardTitle className="text-2xl">Painel Administrativo</CardTitle>
            <p className="text-sm text-muted-foreground">Digite a senha para acessar</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  autoFocus
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Entrar
              </Button>
              <Link href="/">
                <Button type="button" variant="outline" className="w-full bg-transparent">
                  Voltar ao site
                </Button>
              </Link>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao site
          </Link>
          <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Sair
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Painel Administrativo</h1>
          <p className="text-slate-600">Gerencie seu portfólio, avaliações e configurações</p>
        </div>

        <Tabs defaultValue="portfolio" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="portfolio" className="gap-2">
              <Plus className="w-4 h-4" />
              Portfólio
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              Avaliações
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              Configurações
            </TabsTrigger>
          </TabsList>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Form Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Adicionar Novo Projeto
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Título do Projeto *</Label>
                      <Input
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Site Institucional - Empresa XYZ"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Descrição</Label>
                      <Input
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Ex: E-commerce completo com sistema de pagamento"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image">Imagem do Projeto *</Label>
                      <Input id="image" type="file" accept="image/*" onChange={handleImageChange} />
                      <p className="text-xs text-muted-foreground">Ou cole uma URL de imagem abaixo</p>
                      <Input
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://exemplo.com/imagem.jpg"
                      />
                      {imageUrl && (
                        <div className="mt-2 border border-border rounded-lg overflow-hidden">
                          <Image
                            src={imageUrl || "/placeholder.svg"}
                            alt="Preview"
                            width={400}
                            height={300}
                            className="w-full h-48 object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="link">Link do Site *</Label>
                      <Input
                        id="link"
                        type="url"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        placeholder="https://exemplo.com"
                      />
                    </div>

                    <Button type="submit" className="w-full gap-2 bg-blue-600 hover:bg-blue-700">
                      <Plus className="w-4 h-4" />
                      Adicionar ao Portfólio
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Items List */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Projetos Atuais ({items.length})</h2>

                {items.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-muted-foreground">Nenhum projeto adicionado ainda</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <Card key={item.id}>
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                              <Image
                                src={item.imageUrl || "/placeholder.svg"}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground mb-1 truncate">{item.title}</h3>
                              {item.description && (
                                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
                              )}
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-blue-600 hover:underline inline-flex items-center gap-1"
                              >
                                {item.link}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(item.id)}
                              className="flex-shrink-0 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Testimonials Tab */}
          <TabsContent value="testimonials">
            <Card>
              <CardHeader>
                <CardTitle>Avaliações de Clientes ({testimonials.length})</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Gerencie as avaliações que os clientes deixam sobre seus serviços
                </p>
              </CardHeader>
              <CardContent>
                {testimonials.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-muted-foreground">Nenhuma avaliação ainda</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {testimonials.map((testimonial) => (
                      <Card key={testimonial.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-semibold text-slate-900">
                                  {testimonial.firstName} {testimonial.lastName}
                                </h3>
                                <div className="flex gap-1">
                                  {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-slate-600">{testimonial.comment}</p>
                              <p className="text-xs text-slate-400 mt-2">
                                {new Date(testimonial.createdAt).toLocaleDateString("pt-BR")}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteTestimonial(testimonial.id)}
                              className="flex-shrink-0 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Site</CardTitle>
                <p className="text-sm text-muted-foreground">Atualize suas informações de contato e redes sociais</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSettingsSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">Número do WhatsApp</Label>
                    <Input
                      id="whatsapp"
                      value={settings.whatsappNumber}
                      onChange={(e) => setSettingsState({ ...settings, whatsappNumber: e.target.value })}
                      placeholder="(48) 996523284"
                    />
                    <p className="text-xs text-muted-foreground">
                      Formato: (DDD) número. Será usado no botão "Solicitar Orçamento"
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettingsState({ ...settings, email: e.target.value })}
                      placeholder="contato@webinity.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={settings.instagram}
                      onChange={(e) => setSettingsState({ ...settings, instagram: e.target.value })}
                      placeholder="@webinity ou https://instagram.com/webinity"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Localização</Label>
                    <Input
                      id="location"
                      value={settings.location}
                      onChange={(e) => setSettingsState({ ...settings, location: e.target.value })}
                      placeholder="Florianópolis, SC - Brasil"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Salvar Configurações
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
