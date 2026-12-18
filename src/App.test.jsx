import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import App from './App'

test('shows the heading', () => {
  render(<App />)
  expect(screen.getByText('Ayesha CI/CD Demo v2')).toBeTruthy()
})
