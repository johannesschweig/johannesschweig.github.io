import { projData, projectRoutes } from '@/utils/projects.js'
import { getProjectNameFromRoute, buildURL } from '@/utils/index.js'
import router from '@/router'

// required props for projects
const requiredProps = ['route', 'image', 'name', 'slogan', 'clients', 'task', 'industry', 'date']

const assets = import.meta.glob('/src/assets/**/*')

describe('utils/projects.js', () => {
  it('defines all required props for every project', () => {
    projData.forEach(p => {
      requiredProps.forEach(prop => expect(p, `${p.route}: ${prop}`).toHaveProperty(prop))
      expect(p.image).toHaveProperty('src')
      expect(p.image).toHaveProperty('alt')
      expect(Array.isArray(p.clients)).toBe(true)
    })
  })

  it('has a router entry for every project route', () => {
    projData.forEach(p => {
      const matched = router.resolve(p.route).matched
      expect(matched.length, p.route).toBeGreaterThan(0)
      expect(matched[0].name, p.route).not.toBe('bad-not-found')
    })
  })

  it('lists all project routes plus the landing page', () => {
    expect(projectRoutes).toEqual([...projData.map(p => p.route), '/'])
  })
})

describe('utils/index.js', () => {
  it('returns the project for a route, with or without trailing slash', () => {
    projData.forEach(p => {
      expect(getProjectNameFromRoute(p.route)).toEqual(p)
      expect(getProjectNameFromRoute(p.route + '/')).toEqual(p)
    })
  })

  it('returns "404" for unknown routes', () => {
    expect(getProjectNameFromRoute('/foo')).toEqual('404')
    expect(getProjectNameFromRoute('/')).toEqual('404')
  })

  it('builds asset URLs from paths relative to src/assets', () => {
    expect(buildURL('pms/hero.webp')).toContain('/src/assets/pms/hero.webp')
  })

  it('finds every asset referenced in projData', () => {
    projData.forEach(p => {
      // buildURL() never fails for a typo, so check the file exists
      expect(Object.keys(assets)).toContain(`/src/assets/${p.image.src}`)
    })
  })
})
