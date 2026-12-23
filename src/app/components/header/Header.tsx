
import './header.css'
import Link from 'next/link'
import { BiSearch } from 'react-icons/bi'
import ThemeButton from '../themeButton/ThemeButton'
import FavoriteCount from '../favoriteCount/FavoriteCount'

export default function Header() {
  return (
    <div className="header">
      <div className="cont">
        <h1>کافه کاغذ</h1>
        <span>مجله‌ای برای لحظه‌های خواندن</span>
      </div>

      <nav>
        <Link href="/">خانه</Link>
        <Link href="/articles">مقاله‌ها</Link>
        <Link href="/recent">مقاله‌های اخیر</Link>
        <Link href="/about">درباره ما</Link>
        <Link href="/contact">تماس با ما</Link>

        <Link href="/favorites" className="favorites-link">
          ❤️ علاقه‌مندی‌ها
          <FavoriteCount />
        </Link>
      </nav>

      <div className="btn">
        <Link href="/search" className="search-link">
          <BiSearch size={20} />
          جستجو
        </Link>

        <ThemeButton />
      </div>
    </div>
  )
}
