
import Image from 'next/image'
import Link from 'next/link'
import { articles } from '../../data'
import './details.css'

type Props = {
  params: Promise<{ id: string }>
}

export default async function ArticleDetails({ params }: Props) {
  const { id } = await params

  const article = articles.find(
    (item) => String(item.id) === id
  )

  if (!article) {
    return (
      <main className="article-details">
        <div className="details-container">
          <h2>مقاله پیدا نشد!</h2>
          <Link href="/articles" className="back-to-articles">
            بازگشت به مقاله‌ها
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="article-details">
      <div className="details-container">
        <div className="details-image">
          <Image
            src={article.image}
            alt={article.title}
            width={900}
            height={600}
          />
        </div>

        <div className="details-content">
          <span className="details-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="details-description">
            {article.description}
          </p>

          <div className="details-meta">
            <span>{article.date}</span>
            <span>{article.readTime} دقیقه مطالعه</span>
          </div>

          <p className="details-text">
            {article.content}
          </p>

          <Link href="/articles" className="back-to-articles">
            بازگشت به مقاله‌ها
          </Link>
        </div>
      </div>
    </main>
  )
}
