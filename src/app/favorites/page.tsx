
'use client'

import CartArticel from '../components/cartArtice/CartArticel'
import { useFavorites } from '../context/FavoriteContext'
import './favorites.css'

export default function FavoritesPage() {
  const { favorites } = useFavorites()

  return (
    <main className="favorites-page">
      <h1>مقاله‌های موردعلاقه من ❤️</h1>

      <p className="favorites-count">
        تعداد مقاله‌های موردعلاقه: {favorites.length}
      </p>

      {favorites.length === 0 ? (
        <p className="empty-favorites">
          هنوز مقاله‌ای به علاقه‌مندی‌ها اضافه نکرده‌اید.
        </p>
      ) : (
        <div className="cart-list">
          {favorites.map((article) => (
            <CartArticel
              key={article.id}
              artcel={article}
            />
          ))}
        </div>
      )}
    </main>
  )
}
