import React from 'react'
import './hero.css'

import Link from 'next/link'


export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          به دنیای کافه‌کاغذ خوش آمدید
        </h1>

        <p>
          جایی برای کشف دنیای کتاب‌ها،
          داستان‌ها و لحظه‌های ناب خواندن.
        </p>

        <Link href="/articles" className="hero-btn">
          مطالعه مقاله‌ها
        </Link>

      </div>

    </section>
  )
}
