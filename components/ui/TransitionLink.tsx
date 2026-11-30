'use client'

import Link, { type LinkProps } from 'next/link'
import { type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'
import { usePageTransition } from '@/components/providers/TransitionProvider'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  LinkProps & {
    children: ReactNode
    sectionMeta?: { code: string; word: string }
  }

export function TransitionLink({
  href,
  children,
  onClick,
  sectionMeta,
  ...rest
}: Props) {
  const { navigate } = usePageTransition()
  const hrefStr = typeof href === 'string' ? href : href.pathname ?? '/'

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === '_blank'
    ) {
      return
    }
    e.preventDefault()
    navigate(hrefStr, sectionMeta)
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  )
}
