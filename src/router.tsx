import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect
} from '@tanstack/react-router'

import AppShell from '@/components/layout/AppShell'
import BlankLayout from '@/components/layout/BlankLayout'

import OrdersDashboard from '@/views/dashboards/orders'
import MailApp from '@/views/apps/mail'
import { EventCalendar } from '@/views/apps/calendar'
import UserListApp from '@/views/apps/users/list'
import UserViewApp from '@/views/apps/users/view'
import RolesPage from '@/views/apps/roles'
import PermissionsPage from '@/views/apps/permissions'
import DataTable from '@/views/datatables'
import HorizontalForm from '@/views/forms/form-layouts/horizontal'
import VerticalForm from '@/views/forms/form-layouts/vertical'
import FormValidation from '@/views/forms/form-validation'
import UserProfile from '@/views/pages/user-profile'
import UserSettings from '@/views/pages/user-settings'
import Login from '@/views/pages/auth/login'
import Register from '@/views/pages/auth/register'
import ForgotPassword from '@/views/pages/auth/forgot-password'
import ResetPassword from '@/views/pages/auth/reset-password'
import TwoSteps from '@/views/pages/auth/two-steps'
import VerifyEmail from '@/views/pages/auth/verify-email'
import NotFound from '@/views/pages/misc/error-page'
import LandingManager from '@/views/site/landing'
import ChangelogManager from '@/views/site/changelog'
import DocsManager from '@/views/site/docs'
import FaqManager from '@/views/site/faq'
import ThemeManager from '@/views/theme'

const rootRoute = createRootRoute({
  component: Outlet,
  notFoundComponent: () => (
    <BlankLayout>
      <NotFound />
    </BlankLayout>
  )
})

// App-shell routes (sidebar + header + footer).
const appLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  component: AppShell
})

const indexRoute = createRoute({
  getParentRoute: () => appLayout,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/dashboard/orders' })
  }
})

const appRoutes = [
  indexRoute,
  createRoute({ getParentRoute: () => appLayout, path: '/dashboard/orders', component: OrdersDashboard }),
  createRoute({ getParentRoute: () => appLayout, path: '/apps/mail', component: MailApp }),
  createRoute({ getParentRoute: () => appLayout, path: '/apps/calendar', component: EventCalendar }),
  createRoute({ getParentRoute: () => appLayout, path: '/apps/users/list', component: UserListApp }),
  createRoute({ getParentRoute: () => appLayout, path: '/apps/users/view', component: UserViewApp }),
  createRoute({ getParentRoute: () => appLayout, path: '/apps/roles', component: RolesPage }),
  createRoute({ getParentRoute: () => appLayout, path: '/apps/permissions', component: PermissionsPage }),
  createRoute({ getParentRoute: () => appLayout, path: '/datatable', component: DataTable }),
  createRoute({ getParentRoute: () => appLayout, path: '/forms/form-layouts/horizontal', component: HorizontalForm }),
  createRoute({ getParentRoute: () => appLayout, path: '/forms/form-layouts/vertical', component: VerticalForm }),
  createRoute({ getParentRoute: () => appLayout, path: '/forms/form-validation', component: FormValidation }),
  createRoute({ getParentRoute: () => appLayout, path: '/pages/user-profile', component: UserProfile }),
  createRoute({ getParentRoute: () => appLayout, path: '/pages/user-settings', component: UserSettings }),
  createRoute({ getParentRoute: () => appLayout, path: '/site/landing', component: LandingManager }),
  createRoute({ getParentRoute: () => appLayout, path: '/site/changelog', component: ChangelogManager }),
  createRoute({ getParentRoute: () => appLayout, path: '/site/docs', component: DocsManager }),
  createRoute({ getParentRoute: () => appLayout, path: '/site/faq', component: FaqManager }),
  createRoute({ getParentRoute: () => appLayout, path: '/theme', component: ThemeManager })
]

// Blank-layout routes (auth pages + misc).
const blankLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: 'blank',
  component: () => (
    <BlankLayout>
      <Outlet />
    </BlankLayout>
  )
})

const blankRoutes = [
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/auth/login', component: Login }),
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/auth/register', component: Register }),
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/auth/forgot-password', component: ForgotPassword }),
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/auth/reset-password', component: ResetPassword }),
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/auth/two-steps', component: TwoSteps }),
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/auth/verify-email', component: VerifyEmail }),
  createRoute({ getParentRoute: () => blankLayout, path: '/pages/misc/error-page', component: NotFound })
]

const routeTree = rootRoute.addChildren([appLayout.addChildren(appRoutes), blankLayout.addChildren(blankRoutes)])

export const router = createRouter({ routeTree, scrollRestoration: true })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
