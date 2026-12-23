
import Link from 'next/link'
import './footer.css'

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-info">
        <h3>کافه کاغذ</h3>
        <p>مجله‌ای برای لحظه‌های خواندن</p>
        <p>
          جایی برای علاقه‌مندان به کتاب،
          ادبیات و دنیای داستان‌ها.
        </p>
      </div>

      <div className="footer-links">
        <h3>دسترسی سریع</h3>
        <Link href="/">خانه</Link>
        <Link href="/articles">مقاله‌ها</Link>
        <Link href="/recent">مقاله‌های اخیر</Link>
        <Link href="/about">درباره ما</Link>
        <Link href="/favorites">علاقه‌مندی‌ها</Link>
        <Link href="/search">جستجوی مقاله‌ها</Link>
      </div>

      <div className="footer-contact">
        <h3>ارتباط با ما</h3>
        <p>با کافه‌کاغذ همراه باشید.</p>
        <p>دنیای کتاب‌ها همیشه منتظر شماست.</p>
        <Link href="/contact">ارسال پیام به ما</Link>
      </div>

      <div className="footer-bottom">
        <p>تمامی حقوق برای کافه‌کاغذ محفوظ است © 2026</p>
      </div>

    </footer>
  )
}
