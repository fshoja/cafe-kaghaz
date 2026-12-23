
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Article } from '../../../types'
type FavoriteContextType = {
  favorites: Article[]
  addFavorite: (article: Article) => void
  removeFavorite: (id: string) => void
}

const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined)

export function FavoriteProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Article[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem('favorites')
      const parsed = savedFavorites ? JSON.parse(savedFavorites) : []

      const validFavorites = Array.isArray(parsed)
        ? parsed.filter(
            (item): item is Article =>
              item !== null &&
              typeof item === 'object' &&
              typeof item.id === 'string'
          )
        : []

      setFavorites(validFavorites)
    } catch {
      setFavorites([])
    }

    setIsLoaded(true)
  }, [])

  // Save favorites to localStorage
  useEffect(() => {
    if (!isLoaded) return

    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites, isLoaded])

  // Add favorite
  const addFavorite = (article: Article) => {
    if (!article || !article.id) return

    setFavorites((prev) => {
      if (prev.some((item) => item?.id === article.id)) {
        return prev
      }

      return [...prev, article]
    })
  }

  // Remove favorite
  const removeFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.filter((item) => item?.id !== id)
    )
  }

  return (
    <FavoriteContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoriteContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoriteContext)

  if (!context) {
    throw new Error('useFavorites must be used inside FavoriteProvider')
  }

  return context
}
