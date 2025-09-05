"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

interface LikeButtonProps {
  postId: string
  initialLikes: number
}

export function LikeButton({ postId, initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    getUser()
  }, [])

  useEffect(() => {
    if (user) {
      checkIfLiked()
    }
  }, [user, postId])

  const getUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    setUser(user)
  }

  const checkIfLiked = async () => {
    if (!user) return

    const { data } = await supabase.from("likes").select("id").eq("post_id", postId).eq("user_id", user.id).single()

    setIsLiked(!!data)
  }

  const handleLike = async () => {
    if (!user) {
      // Redirect to login
      window.location.href = "/auth/login"
      return
    }

    setIsLoading(true)
    try {
      if (isLiked) {
        // Unlike
        const { error } = await supabase.from("likes").delete().eq("post_id", postId).eq("user_id", user.id)

        if (!error) {
          setIsLiked(false)
          setLikes((prev) => prev - 1)
        }
      } else {
        // Like
        const { error } = await supabase.from("likes").insert({
          post_id: postId,
          user_id: user.id,
        })

        if (!error) {
          setIsLiked(true)
          setLikes((prev) => prev + 1)
        }
      }
    } catch (error) {
      console.error("Error toggling like:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant={isLiked ? "default" : "outline"}
      size="sm"
      onClick={handleLike}
      disabled={isLoading}
      className={isLiked ? "bg-primary text-primary-foreground" : ""}
    >
      <Heart className={`w-4 h-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
      {likes} {likes === 1 ? "Like" : "Likes"}
    </Button>
  )
}
