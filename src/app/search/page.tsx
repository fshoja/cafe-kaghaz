

import { articles } from '../data'
import SearchContent from '../components/searchContent/SearchContent'
import './search.css'
export default function SearchPage() {
  return (
    <main className="search-page">
      <h1>جستجوی مقاله‌ها</h1>
      <p >مقاله موردنظرت رو پیدا کن.</p>

      <SearchContent articles={articles} />
    </main>
  )
}

