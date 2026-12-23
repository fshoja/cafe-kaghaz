
import Image from 'next/image'
import { BiTime } from 'react-icons/bi'
import Link from 'next/link'
import './CartArticel.css'
import type { Article } from '../../../../types' 
import FavoriteButton from '../FavoriteButton'

type Props = {
  artcel: Article
  priority?: boolean
}

export default function CartArticel({
  artcel,
  priority = false,
}: Props) {
  
  return (
    <div className="cart-article">

      <div className="img">
        <Image
          src={artcel.image}
          alt={artcel.title}
          width={400}
          height={300}
          priority={priority}
        />

        <FavoriteButton article={artcel} />
      </div>

      <div className="content">
        <h2>{artcel.title}</h2>

        <p>{artcel.description}</p>

        <span>{artcel.category}</span>
        <span>{artcel.date}</span>

        <span className="read-time">
          <BiTime size={20} />
          {artcel.readTime} دقیقه مطالعه
        </span>

        <Link
          href={`/articles/${artcel.id}`}
          className="read-more"
        >
          ادامه مطلب
        </Link>
      </div>

    </div>
  )
}
