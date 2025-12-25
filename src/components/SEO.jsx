import { Helmet } from 'react-helmet-async'

const SEO = () => {
  return (
    <Helmet>
      {/* Additional meta tags can be added here if needed */}
      <meta name="theme-color" content="#3d51f5" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    </Helmet>
  )
}

export default SEO
