const posts = [
  {
    title: "How To Prepare For Your Bridal Makeup Appointment",
    excerpt: "Simple tips for glowing skin and long-lasting makeup.",
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200"
  },
  {
    title: "Best Hair Care Routine After Salon Coloring",
    excerpt: "Keep your hair color fresh, shiny and protected.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200"
  },
  {
    title: "Facial Treatments That Help Dry Skin",
    excerpt: "A guide to hydration, glow and skin barrier support.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200"
  }
];

export default function BlogPage() {
  return (
    <main>
      <section className="bg-cream py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Latest News</p>
        <h1 className="mt-4 heading-xl">Our Blog</h1>
      </section>
      <section className="section-y">
        <div className="container-page grid gap-10 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title}>
              <div className="aspect-[4/3] bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }} />
              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-copper">Beauty Tips</p>
              <h2 className="mt-2 font-display text-2xl">{post.title}</h2>
              <p className="mt-3 leading-7 text-neutral-600">{post.excerpt}</p>
              <button className="mt-5 text-xs font-semibold uppercase tracking-[0.2em]">Read More</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
