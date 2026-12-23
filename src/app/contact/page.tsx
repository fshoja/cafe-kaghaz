import React from 'react'
import './contact.css'
import ContactForm from '../components/formContact/ContactForm'

export default function Contact() {
  return (
      <main className="contact-page">
      <section className="contact-hero">
        <h1>تماس با کافه‌کاغذ</h1>
        <p>خوشحال می‌شیم صدای شما رو بشنویم.</p>
      </section>

      <section className="contact-content">
        <h2>با ما در ارتباط باشید</h2>

        <p>
          اگر پیشنهاد، انتقاد یا سوالی دارید،
          از طریق راه‌های ارتباطی زیر با ما در تماس باشید.
        </p>

        <div className="contact-info">
          <p>ایمیل: info@cafekaghaz.com</p>
          <p>اینستاگرام: @cafekaghaz</p>
        </div>

        <ContactForm />
      </section>
    </main>
  )
}