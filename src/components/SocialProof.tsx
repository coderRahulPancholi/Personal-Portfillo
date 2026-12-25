import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { posts, testimonials } from '../data/portfolio'

export default function SocialProof() {
  const [index, setIndex] = useState(0)
  if (!testimonials.length && !posts.length) return null

  const current = testimonials[index]
  const step = (by: number) => setIndex((i) => (i + by + testimonials.length) % testimonials.length)

  return (
    <section id="insights" className="grid gap-8 pt-20 lg:grid-cols-2">
      {current && (
        <div>
          <h2 className="text-2xl font-bold text-white">Testimonials</h2>
          <figure className="card mt-6 p-6">
            <blockquote>“{current.quote}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-accent font-bold text-white">{current.author[0]}</span>
              <span className="text-sm"><b className="block text-white">{current.author}</b>{current.title}</span>
            </figcaption>
          </figure>
          <div className="mt-4 flex items-center justify-center gap-3">
            <button onClick={() => step(-1)} aria-label="Previous"><ChevronLeft /></button>
            {testimonials.map((t, i) => (
              <button key={t.author} onClick={() => setIndex(i)} aria-label={`Testimonial ${i + 1}`} className={`size-2 rounded-full ${i === index ? 'bg-accent' : 'bg-white/20'}`} />
            ))}
            <button onClick={() => step(1)} aria-label="Next"><ChevronRight /></button>
          </div>
        </div>
      )}
      {posts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-white">Latest Blog</h2>
          <div className="mt-6 grid gap-4">
            {posts.map((post) => (
              <a key={post.url} href={post.url} className="card p-5 transition hover:-translate-y-1">
                <h3 className="font-semibold text-white">{post.title}</h3>
                <p className="mt-2 text-xs">{post.date} · {post.readTime}</p>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
