import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from '../App.jsx'
import { featured, archivePreviews } from '../data/projects.js'

describe('App (reduced-motion fallback)', () => {
  it('renders nav, hero, and all five sections', () => {
    render(<App />)
    expect(
      screen.getByRole('navigation', { name: 'Primary' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /selected work/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /from database to deployment/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Curriculum')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /hiring for backend ?or fullstack/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('previews all featured and archived work, resetting the index per collection', () => {
    render(<App />)
    for (const [label, projects] of [
      ['Featured', featured],
      ['Archive', archivePreviews],
    ]) {
      const collection = screen.getByRole('button', {
        name: label + ' 0' + projects.length,
      })
      fireEvent.click(collection)
      expect(collection).toHaveAttribute('aria-pressed', 'true')
      const list = screen.getByRole('list', { name: label + ' projects' })
      const buttons = within(list).getAllByRole('button')
      expect(buttons).toHaveLength(projects.length)
      expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
      projects.forEach((p, i) => {
        expect(buttons[i]).toHaveTextContent(p.name)
        fireEvent.click(buttons[i])
        expect(
          screen.getByRole('img', { name: p.title || p.name }),
        ).toHaveAttribute('src', p.img)
      })
    }
    fireEvent.click(screen.getByRole('button', { name: /Featured 06/ }))
    expect(screen.getByText(featured[0].desc)).toBeInTheDocument()
  })

  it('recovers from a failed preview without losing the selection', () => {
    render(<App />)
    const preview = () => screen.getByRole('img', { name: featured[0].title })
    fireEvent.error(preview())
    expect(screen.getByRole('alert')).toHaveTextContent(featured[0].name)
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(screen.getByRole('status')).toHaveTextContent(/loading preview/i)
    fireEvent.load(preview())
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(preview()).toHaveAttribute('src', featured[0].img)
  })

  it('closes the menu on Escape, outside clicks, and link selection', () => {
    render(<App />)
    const menu = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(menu)
    expect(menu).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(screen.getByRole('link', { name: 'Work' }), {
      key: 'Escape',
    })
    expect(menu).toHaveFocus()
    expect(menu).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menu)
    fireEvent.pointerDown(screen.getByRole('main'))
    expect(menu).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menu)
    fireEvent.click(screen.getByRole('link', { name: 'About' }))
    expect(menu).toHaveAttribute('aria-expanded', 'false')
  })

  it('shows the selected description inline', () => {
    render(<App />)
    expect(screen.getByText(featured[0].desc)).toBeInTheDocument()
    expect(document.querySelector('.project-dialog')).toBeNull()
    expect(document.querySelector('.case-open')).toBeNull()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps the bio, contact details and CV available', () => {
    render(<App />)
    const bio = [...document.querySelectorAll('.bio p')]
      .map((p) => p.textContent.trim())
      .join(' ')
    expect(bio).toBe(
      'I am Fadilatur Rokhman, a fullstack developer with backend roots and more than four years of professional experience. I build web applications, business platforms, CMS and POS systems, transaction flows, and service integrations, and I deploy and run them on AWS. I use AI across my daily work to get routine tasks done faster, without lowering the bar on reliability, security, or maintainability. I am open to backend and fullstack roles where one person can own the path from the database to production.',
    )
    expect(screen.getAllByText('fadilatur38@gmail.com').length).toBeGreaterThan(
      0,
    )
    expect(screen.getByText('Probolinggo, Indonesia')).toBeInTheDocument()
    expect(screen.getAllByText('Open to opportunities')[0]).toBeInTheDocument()
    const cv = screen.getByText('Curriculum').closest('a')
    expect(cv?.getAttribute('href')).toBe(
      'cv/CV FADILATUR ROKHMAN-compressed.pdf',
    )
    expect(screen.getByText('From database')).toBeInTheDocument()
    expect(screen.getByText('to deployment.')).toBeInTheDocument()
    expect(screen.getByText('View selected work')).toBeInTheDocument()
  })

  it('keeps legacy anchor ids reachable', () => {
    render(<App />)
    for (const id of ['work', 'profile', 'cv', 'contact']) {
      expect(document.getElementById(id)).not.toBeNull()
    }
  })
})

it('cycles through scenes in either direction without motion', () => {
  render(<App />)
  expect(screen.getByText('Singularity')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Previous scene' }))
  expect(screen.getByText('Supernova')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Next scene' }))
  expect(screen.getByText('Singularity')).toBeInTheDocument()
})

it('switches projects with the index, keyboard and swipe', () => {
  render(<App />)
  const select = screen.getByRole('button', { name: /Javamifi/i })
  fireEvent.click(select)
  expect(screen.getByText(featured[1].desc)).toBeInTheDocument()
  fireEvent.keyDown(select, { key: 'ArrowLeft' })
  expect(screen.getByText(featured[0].desc)).toBeInTheDocument()
  const view = document.getElementById('project-preview')
  fireEvent.touchStart(view, { touches: [{ clientX: 84, clientY: 60 }] })
  fireEvent.touchEnd(view, { changedTouches: [{ clientX: 220, clientY: 66 }] })
  expect(
    screen.getByRole('heading', { name: featured[5].name }),
  ).toBeInTheDocument()
})
