

import { articles } from '../data'
import CartArticel from '../components/cartArtice/CartArticel'
import './recent.css'

export default function RecentPage() {
  const recentArticles = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)

  return (
    <main className="recent-page">
      <h1>مقاله‌های اخیر کافه‌کاغذ</h1>
      <p>جدیدترین مطالب منتشرشده در کافه‌کاغذ</p>

      <div className="cart-list">
        {recentArticles.map(article => (
          <CartArticel key={article.id} artcel={article} />
        ))}
      </div>
    </main>
  )
}

