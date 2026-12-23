
import {articles} from '../../data'
import './ArticelSection.css'
import CartArticel from '../cartArtice/CartArticel'
import Link from 'next/link'

export default function ArticelSection() {
  const latestArticles = articles.slice(0, 6)

  return (
    <section className="article-section">

      <div className="article-section-title">
        <h2>مقاله‌های کافه‌کاغذ</h2>
        <p>مطالبی برای علاقه‌مندان به کتاب و ادبیات</p>
      </div>

      <div className="cart-list">
        
{latestArticles.map((article, index) => (
  <CartArticel
    key={article.id}
    artcel={article}
    priority={index === 0}
  />
))}
      </div>

      <div className="all-articles">
        <Link href="/articles">
          مشاهده همه مقاله‌ها
        </Link>
      </div>

    </section>
  )
}
