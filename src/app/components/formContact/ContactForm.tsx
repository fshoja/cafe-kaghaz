
'use client'

import React, { useState } from 'react'
import './contact-form.css'

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    const form = e.currentTarget

    setLoading(true)
    setStatus('')

    setTimeout(() => {
      setStatus('فرم شما با موفقیت بررسی شد ❤️')
      form.reset()
      setLoading(false)
    }, 500)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>ارسال پیام</h2>

      <input
        name="name"
        type="text"
        placeholder="نام و نام خانوادگی"
        required
      />

      <input
        name="email"
        type="email"
        placeholder="ایمیل شما"
        required
      />

      <input
        name="subject"
        type="text"
        placeholder="موضوع پیام"
        required
      />

      <textarea
        name="message"
        placeholder="پیام خود را بنویسید..."
        rows={5}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? 'در حال بررسی...' : 'ارسال پیام'}
      </button>

      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}
    </form>
  )
}
