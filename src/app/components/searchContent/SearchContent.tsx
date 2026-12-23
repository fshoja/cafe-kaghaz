
'use client'

import { useState } from 'react'
import type { Article } from '../../../../types'
import CartArticel from '../cartArtice/CartArticel'

type Props = {
  articles: Article[]
}

export default function SearchContent({ articles }: Props) {
  const [search, setSearch] = useState('')

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase().trim()) ||
    article.category.toLowerCase().includes(search.toLowerCase().trim())
  )

  return (
    <section className="search-content">
      <div className="search-box">
        <input
          type="search"
          placeholder="عنوان یا دسته‌بندی مقاله را جست‌وجو کن..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="جستجوی مقاله‌ها"
        />
      </div>

      <p className="search-count">
        {search.trim()
          ? `${filteredArticles.length} مقاله پیدا شد`
          : `تعداد کل مقاله‌ها: ${articles.length}`}
      </p>

      {filteredArticles.length > 0 ? (
        <div className="search-results">
          {filteredArticles.map((article) => (
            <CartArticel key={article.id} artcel={article} />
          ))}
        </div>
      ) : (
        <div className="search-empty">
          <span>🔎</span>
          <h3>مقاله‌ای پیدا نشد!</h3>
          <p>عنوان یا دسته‌بندی دیگری را امتحان کن.</p>
        </div>
      )}
    </section>
  )
}
