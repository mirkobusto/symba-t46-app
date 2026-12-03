// A text of the privacy notice or of the terms of use may point to another page of the
// tool as [Terms of use](/terms): the notice names the Terms of use and My account, and a
// reader should get there in one click. Only paths of this app (a slash and a word) turn
// into links; anything else is printed as written.

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const PAGE_LINK = /\[([^\]]+)\]\((\/[\w-]+)\)/g

export function withLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  let from = 0
  for (const m of text.matchAll(PAGE_LINK)) {
    const at = m.index ?? 0
    if (at > from) parts.push(text.slice(from, at))
    parts.push(<Link key={at} to={m[2]}>{m[1]}</Link>)
    from = at + m[0].length
  }
  if (from < text.length) parts.push(text.slice(from))
  return parts
}
