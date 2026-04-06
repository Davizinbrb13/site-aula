import { MetadataRoute } from 'next'

export default function definirDiretivasDeRobots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://metaconsultoria.com.br/sitemap.xml',
  }
}
