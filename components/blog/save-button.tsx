"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Bookmark } from "lucide-react"

interface SaveButtonProps {
  postId: string
}

export function SaveButton({ postId }: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    getUser()
  }, [])

  useEffect(() => {
    if (user) {
      checkIfSaved()
    }
  }, [user, postId])

  const getUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    setUser(user)
  }

  const checkIfSaved = async () => {
    if (!user) return

    // For now, we'll use the likes table to simulate saved posts
    // In a real app, you'd create a separate "saved_posts" table
    const { data } = await supabase.from("likes").select("id").eq("post_id", postId).eq("user_id", user.id).single()

    setIsSaved(!!data)
  }

  const handleSave = async () => {
    if (!user) {
      window.location.href = "/auth/login"
      return
    }

    setIsLoading(true)
    try {
      if (isSaved) {
        // Unsave - remove from likes (simulating saved posts)
        const { error } = await supabase.from("likes").delete().eq("post_id", postId).eq("user_id", user.id)

        if (!error) {
          setIsSaved(false)
        }
      } else {
        // Save - add to likes (simulating saved posts)
        const { error } = await supabase.from("likes").insert({
          post_id: postId,
          user_id: user.id,
        })

        if (!error) {
          setIsSaved(true)
        }
      }
    } catch (error) {
      console.error("Error toggling save:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button variant={isSaved ? "default" : "outline"} size="sm" onClick={handleSave} disabled={isLoading}>
      <Bookmark className={`w-4 h-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
      {isSaved ? "Guardado" : "Guardar"}
    </Button>
  )
}
