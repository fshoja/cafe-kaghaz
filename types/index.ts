export type Article = {
  id: string
  image: string
  date: string
  category: string
  title: string
  description: string
  readTime: number
  content: string
}


export type Message = {
  id?: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}