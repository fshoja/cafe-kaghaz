
'use client'

import { BiHeart } from 'react-icons/bi'
import { BsFillHeartFill } from 'react-icons/bs'
import { useFavorites } from '../context/FavoriteContext'
import type { Article } from '../../../types'
type Props = {
  article: Article
}

export default function FavoriteButton({ article }: Props) {
  const { favorites, addFavorite, removeFavorite } = useFavorites()
const isFavorite = favorites.some(
  (item) => item?.id === article?.id
)

  const handleFavorite = () => {
    if (isFavorite) {
      removeFavorite(article.id)
    } else {
      addFavorite(article)
    }
  }

  return (
    <button
      type="button"
      className="favorite-button"
      onClick={handleFavorite}
      aria-label={
        isFavorite
          ? 'حذف از علاقه‌مندی‌ها'
          : 'افزودن به علاقه‌مندی‌ها'
      }
      aria-pressed={isFavorite}
    >
      {isFavorite ? (
        <BsFillHeartFill size={24} />
      ) : (
        <BiHeart size={24} />
      )}
    </button>
  )
}
