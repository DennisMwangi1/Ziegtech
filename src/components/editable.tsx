import { createContext, useContext, type ReactNode } from 'react'
import { Image, Text, usePageContent } from '@andishi/runtime/react'
import type { ComponentProps } from 'react'
type TextTag = ComponentProps<typeof Text>['as']

/**
 * Visual editing (Andishi Studio → Content → Edit content).
 *
 * <EditablePage path="/services"> loads that page's copy from Andishi and tells every
 * <T> and <Img> inside it which page it belongs to. Each one shows its `fallback`
 * (the text in this codebase) until the team writes their own copy in the studio.
 *
 * Section and field names must be lowercase snake_case: ^[a-z][a-z0-9_]{0,39}$.
 * `shared` copy (the closing banner) lives on "/" and is read by every page.
 */

const PagePath = createContext('/')

export function EditablePage({ path, children }: { path: string; children: ReactNode }) {
  usePageContent({ path, sections: path === '/' ? undefined : ['/'] })
  return <PagePath.Provider value={path}>{children}</PagePath.Provider>
}

type TProps = {
  section: string
  field: string
  fallback: string
  as?: TextTag
  className?: string
  shared?: boolean
}

/** Editable text */
export function T({ shared, ...props }: TProps) {
  const path = useContext(PagePath)
  return <Text {...props} path={shared ? '/' : path} />
}

type ImgProps = {
  section: string
  field: string
  fallbackSrc: string
  fallbackAlt: string
  className?: string
  priority?: boolean
  sizes?: string
}

/** Editable photo */
export function Img(props: ImgProps) {
  const path = useContext(PagePath)
  return <Image {...props} path={path} />
}
