import { useMemo, useState } from 'react'

const products = [
  {
    name: 'Mori Lounge Chair',
    category: 'Furniture',
    price: 248,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=85',
    color: 'bg-[#d9e4dc]',
  },
  {
    name: 'Arc Ceramic Set',
    category: 'Homeware',
    price: 64,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85',
    color: 'bg-[#eee1d5]',
  },
  {
    name: 'Luna Desk Lamp',
    category: 'Lighting',
    price: 118,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
    color: 'bg-[#e4e3d8]',
  },
  {
    name: 'Noma Linen Throw',
    category: 'Textiles',
    price: 82,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85',
    color: 'bg-[#e9ddd3]',
  },
  {
    name: 'Forma Side Table',
    category: 'Furniture',
    price: 176,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=85',
    color: 'bg-[#e1e5df]',
  },
  {
    name: 'Onda Glass Vase',
    category: 'Homeware',
    price: 46,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85',
    color: 'bg-[#dce4e5]',
  },
]

const categories = ['All pieces', 'Furniture', 'Homeware', 'Lighting', 'Textiles']

function Product() {

   throw new Error("error aa gaya hia ");
   

  const [activeCategory, setActiveCategory] = useState('All pieces')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === 'All pieces' || product.category === activeCategory
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })

    return [...filtered].sort((first, second) => {
      if (sort === 'price-low') return first.price - second.price
      if (sort === 'price-high') return second.price - first.price
      return second.rating - first.rating
    })
  }, [activeCategory, search, sort])

  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#17221b]">
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-10 border-b border-[#d8ddd7] pb-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#597260]">The everyday edit / 2026</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">Objects with a quieter point of view.</h1>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#667169] lg:justify-self-end">Thoughtful pieces for considered spaces. Designed to be lived with, not just looked at.</p>
        </div>

        <div className="flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${activeCategory === category ? 'border-[#17221b] bg-[#17221b] text-white' : 'border-[#d8ddd7] bg-transparent text-[#667169] hover:border-[#718878] hover:text-[#17221b]'}`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pieces" className="w-full rounded-full border border-[#d8ddd7] bg-transparent px-5 py-2.5 text-sm outline-none transition placeholder:text-[#98a29b] focus:border-[#597260] sm:w-52" />
            </label>
            <label className="sr-only" htmlFor="sort-products">Sort products</label>
            <select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-full border border-[#d8ddd7] bg-[#f6f5f1] px-5 py-2.5 text-sm text-[#667169] outline-none focus:border-[#597260]">
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
            </select>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between text-sm text-[#89948b]">
          <span>{visibleProducts.length} pieces</span>
          <span className="hidden sm:block">Free delivery over $150</span>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <article key={product.name} className="group">
                <div className={`relative mb-4 aspect-[4/4.4] overflow-hidden rounded-[2px] ${product.color}`}>
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover mix-blend-multiply transition duration-700 ease-out group-hover:scale-105" />
                  <button type="button" aria-label={`Add ${product.name} to favorites`} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-lg text-[#17221b] shadow-sm transition hover:bg-white">♡</button>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-[0.15em] text-[#89948b]">{product.category}</p>
                    <h2 className="text-lg font-medium tracking-[-0.02em]">{product.name}</h2>
                    <p className="mt-2 text-sm text-[#89948b]">★ {product.rating}</p>
                  </div>
                  <p className="pt-5 text-base font-medium">${product.price}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-[#cbd3cc] py-20 text-center text-[#667169]">No pieces found. Try another search.</div>
        )}
      </section>
    </main>
  )
}

export default Product