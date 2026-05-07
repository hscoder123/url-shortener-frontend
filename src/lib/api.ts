const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

export interface ShortenRequest {
  long_url: string
  alias?: string
}

export interface ShortenResponse {
  id: string
  long_url: string
  short_url: string
  alias: string | null
  expires_at: string
}

export interface URLStats {
  id: string
  long_url: string
  short_url: string
  alias: string | null
  created_at: string
  expires_at: string
  click_count: number
}

export async function shortenURL(payload: ShortenRequest): Promise<ShortenResponse> {
  const res = await fetch(`${API_URL}/url`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Failed to shorten URL')
  }
  return res.json()
}

export async function getURLStats(): Promise<URLStats[]> {
  const res = await fetch(`${API_URL}/url/stats`)
  if (!res.ok) throw new Error('Failed to fetch stats')
  return res.json()
}

export function getShortLink(shortCode: string): string {
  return `${BASE_URL}/${shortCode}`
}
