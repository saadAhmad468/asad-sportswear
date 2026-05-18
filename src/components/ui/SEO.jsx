import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, image }) {
  const fullTitle = title ? `${title} | ASAD SPORTSWEAR` : 'ASAD SPORTSWEAR | Premium Athletic Wear'
  const desc = description || 'Premium sportswear, gym wear, football & cricket kits, sneakers, and fitness gear. Shop ASAD SPORTSWEAR.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {image && <meta property="og:image" content={image} />}
    </Helmet>
  )
}
