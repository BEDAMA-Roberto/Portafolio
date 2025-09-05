import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, User, ArrowRight } from "lucide-react"

interface Post {
  id: string
  title: string
  excerpt: string
  content: string
  created_at: string
  profiles: {
    display_name: string
  }
}

export async function BlogPreviewSection() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from("posts")
    .select(`
      id,
      title,
      excerpt,
      content,
      created_at,
      profiles!posts_author_id_fkey(display_name)
    `)
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(3)

  if (!posts || posts.length === 0) {
    return null
  }

  return (
    <section id="blog-preview" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Últimas Publicaciones</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comparto conocimientos sobre gestión, excelencia operacional y ciberseguridad
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          {posts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="line-clamp-2 text-primary">
                  <Link href={`/blog/${post.id}`} className="hover:underline">
                    {post.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {post.excerpt || post.content.substring(0, 120) + "..."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{post.profiles?.display_name || "Roberto"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.created_at).toLocaleDateString("es-ES")}</span>
                  </div>
                </div>
                <Link href={`/blog/${post.id}`}>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Leer más
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog">
            <Button className="bg-primary hover:bg-primary/90">
              Ver todos los posts
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
