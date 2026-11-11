// Compatibility shim: maps the handful of Next.js APIs used by the imported
// corpus onto TanStack Router. Do not add surface area; shrink it as blocks
// are converted to native router calls.
import {
  Link as RouterLink,
  useLocation,
  useNavigate,
  useRouter as useTanStackRouter,
  type LinkProps as RouterLinkProps,
} from '@tanstack/react-router'
import type { AnchorHTMLAttributes } from 'react'

type LinkShimProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: RouterLinkProps['to'] | string
}

function Link({ href, ...rest }: LinkShimProps) {
  return <RouterLink to={href as RouterLinkProps['to']} {...rest} />
}

export function usePathname() {
  return useLocation({ select: (l) => l.pathname })
}

export function useSearchParams() {
  const search = useLocation({ select: (l) => l.searchStr })
  return new URLSearchParams(search)
}

export function useRouter() {
  const navigate = useNavigate()
  const router = useTanStackRouter()
  return {
    push: (href: string) => navigate({ to: href }),
    replace: (href: string) => navigate({ to: href, replace: true }),
    back: () => router.history.back(),
    forward: () => router.history.forward(),
    refresh: () => router.invalidate(),
    prefetch: () => {},
  }
}

export default Link
