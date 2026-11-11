// Upstream fetched promoted nav-apps from a vendor CDN. Removed per the
// component-sources register; returns an empty list until the lab ships
// its own promoted-app feed.
export type NavApp = {
  icon: string
  name: string
  href: string
  openInNewTab?: boolean
}

export const getNavApps = async (): Promise<NavApp[]> => []
