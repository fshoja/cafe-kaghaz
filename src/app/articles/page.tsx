
import './articles.css'
import { articles } from '../data'
import CartArticel from '../components/cartArtice/CartArticel'

export default function ArticlesPage() {
  return (
    <main className="articles-page">
      <div className="articles-page-title">
        <h1>همه مقاله‌های کافه‌کاغذ</h1>
        <p>مطالبی برای علاقه‌مندان به کتاب و ادبیات</p>
      </div>

      <div className="cart-list">
        {articles.map((article) => (
          <CartArticel
            key={article.id}
            artcel={article}
          />
        ))}
      </div>
    </main>
  )
}
