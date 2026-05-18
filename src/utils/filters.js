export const filterProducts = (products, { category, search, minPrice, maxPrice, tags }) => {
  let result = [...products]

  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category)
  }

  if (search?.trim()) {
    const q = search.toLowerCase().trim()
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    )
  }

  if (minPrice != null && minPrice !== '') {
    result = result.filter((p) => p.price >= Number(minPrice))
  }

  if (maxPrice != null && maxPrice !== '') {
    result = result.filter((p) => p.price <= Number(maxPrice))
  }

  if (tags?.length) {
    result = result.filter((p) => tags.some((t) => p.tags.includes(t)))
  }

  return result
}

export const sortProducts = (products, sortBy) => {
  const sorted = [...products]
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'name':
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    case 'newest':
    default:
      return sorted.sort((a, b) => b.id - a.id)
  }
}
