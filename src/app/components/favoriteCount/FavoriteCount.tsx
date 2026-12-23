
'use client'

import { useFavorites } from '../../context/FavoriteContext'

export default function FavoriteCount() {
  const { favorites } = useFavorites()

  return (
    <span className="favorite-count">
      {favorites.length}
    </span>
  )
}
