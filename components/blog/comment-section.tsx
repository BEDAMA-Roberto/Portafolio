"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageCircle, Send } from "lucide-react"

interface Comment {
  id: string
  content: string
  created_at: string
  author_id: string
  profiles: {
    display_name: string
  }
}

interface CommentSectionProps {
  postId: string
}

export function CommentSection({ postId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    fetchComments()
    getUser()
  }, [postId])

  const getUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    setUser(user)
  }

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from("comments")
      .select(`
        *,
        profiles!comments_author_id_fkey(display_name)
      `)
      .eq("post_id", postId)
      .order("created_at", { ascending: true })

    if (data) {
      setComments(data)
    }
  }

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return

    setIsLoading(true)
    try {
      const { error } = await supabase.from("comments").insert({
        post_id: postId,
        author_id: user.id,
        content: newComment.trim(),
      })

      if (!error) {
        setNewComment("")
        fetchComments()
      }
    } catch (error) {
      console.error("Error posting comment:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          Comentarios ({comments.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Comment Form */}
        {user ? (
          <form onSubmit={handleSubmitComment} className="space-y-4">
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Escribe tu comentario..."
              rows={3}
            />
            <Button type="submit" disabled={isLoading || !newComment.trim()}>
              <Send className="w-4 h-4 mr-2" />
              {isLoading ? "Enviando..." : "Comentar"}
            </Button>
          </form>
        ) : (
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <p className="text-muted-foreground mb-2">Inicia sesión para comentar</p>
            <Button variant="outline" size="sm">
              <a href="/auth/login">Iniciar Sesión</a>
            </Button>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3 p-4 bg-muted/30 rounded-lg">
              <Avatar className="w-8 h-8">
                <AvatarFallback>{comment.profiles?.display_name?.charAt(0).toUpperCase() || "U"}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{comment.profiles?.display_name || "Usuario"}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(comment.created_at).toLocaleDateString("es-ES")}
                  </span>
                </div>
                <p className="text-sm leading-relaxed">{comment.content}</p>
              </div>
            </div>
          ))}

          {comments.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No hay comentarios aún. ¡Sé el primero en comentar!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
