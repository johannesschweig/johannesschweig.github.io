import { mount, RouterLinkStub } from '@vue/test-utils'
import Tag from '@/components/elements/Tag.vue'
import TextExpand from '@/components/elements/TextExpand.vue'
import ProjectPreview from '@/components/elements/ProjectPreview.vue'
import Projects from '@/components/content/Projects.vue'
import About from '@/components/content/About.vue'
import { projData } from '@/utils/projects.js'

const stubs = { 'router-link': RouterLinkStub }

describe('Tag.vue', () => {
  it('renders its text', () => {
    const wrapper = mount(Tag, { props: { text: 'UX', type: 'primary', bg: 'light' } })
    expect(wrapper.text()).toBe('UX')
  })
})

describe('TextExpand.vue', () => {
  const text = 'a'.repeat(50)

  it('truncates long text and toggles', async () => {
    const wrapper = mount(TextExpand, { props: { text, limit: 10 } })
    expect(wrapper.text()).toContain('a'.repeat(10) + '...')
    expect(wrapper.text()).not.toContain('a'.repeat(11))
    await wrapper.find('span').trigger('click')
    expect(wrapper.text()).toContain(text)
    expect(wrapper.text()).toContain('Less')
  })

  it('shows short text without toggle', () => {
    const wrapper = mount(TextExpand, { props: { text: 'short', limit: 10 } })
    expect(wrapper.find('span').exists()).toBe(false)
  })
})

describe('ProjectPreview.vue', () => {
  it('links to the project route', () => {
    const wrapper = mount(ProjectPreview, { props: { projProps: projData[0] }, global: { stubs } })
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe(projData[0].route)
    expect(wrapper.text()).toContain(projData[0].name)
  })
})

describe('Projects.vue', () => {
  it('hides projects with active: false', () => {
    const wrapper = mount(Projects, { global: { stubs } })
    const visible = projData.filter(p => p.active !== false)
    expect(projData.some(p => p.active === false)).toBe(true)
    expect(wrapper.findAllComponents(ProjectPreview)).toHaveLength(visible.length)
  })
})

describe('About.vue', () => {
  it('renders', () => {
    const wrapper = mount(About)
    expect(wrapper.find('h1').text()).toBe('About')
  })
})
