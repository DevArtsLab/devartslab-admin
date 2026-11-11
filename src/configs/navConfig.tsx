// Third-party Imports
import type * as Icon from "lucide-react";

import type { Role } from "@/lib/auth";

type IconName = keyof typeof Icon;

export type MenuLeafSubItem = {
  label: string;
  href: string;
  activePath?: string;
  badge?: string;
  badgeClassName?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  role?: Role;
};

export type MenuGroupSubItem = {
  label: string;
  childItems: MenuLeafSubItem[];
  role?: Role;
};

export type MenuSubItem = MenuLeafSubItem | MenuGroupSubItem;

export type MenuItem = {
  icon: IconName;
  label: string;
} & (
  | {
      href: string;
      badge?: string;
      badgeClassName?: string;
      childItems?: never;
      target?: "_blank" | "_self" | "_parent" | "_top";
      role?: Role;
    }
  | {
      href?: never;
      badge?: string;
      badgeClassName?: string;
      childItems: MenuSubItem[];
      role?: Role;
    }
);

export type NavItem = {
  groupLabel?: string;
  items: MenuItem[];
};

export const navItems: NavItem[] = [
  {
    groupLabel: "Dashboard & Layouts",
    items: [
      {
        icon: "Package",
        label: "Orders",
        href: "/dashboard/orders",
      },
    ],
  },
  {
    groupLabel: "Apps",
    items: [
      {
        icon: "MailIcon",
        label: "Mail",
        href: "/apps/mail",
        role: "director",
      },
      {
        icon: "CalendarIcon",
        label: "Calendar",
        href: "/apps/calendar",
        role: "director",
      },
      {
        icon: "UsersIcon",
        label: "Users",
        role: "director",
        childItems: [
          { label: "List", href: "/apps/users/list" },
          { label: "View", href: "/apps/users/view" },
        ],
      },
      {
        icon: "ShieldCheckIcon",
        label: "Roles & Permissions",
        role: "owner",
        childItems: [
          { label: "Roles", href: "/apps/roles" },
          { label: "Permissions", href: "/apps/permissions" },
        ],
      },
    ],
  },
  {
    groupLabel: "Site",
    items: [
      {
        icon: "LayoutTemplate",
        label: "Landing Page",
        href: "/site/landing",
        role: "director",
      },
      {
        icon: "HistoryIcon",
        label: "Changelog",
        href: "/site/changelog",
        role: "director",
      },
      {
        icon: "BookOpenIcon",
        label: "Documentation",
        href: "/site/docs",
        role: "director",
      },
      {
        icon: "CircleHelpIcon",
        label: "FAQ",
        href: "/site/faq",
        role: "director",
      },
    ],
  },
  {
    groupLabel: "Data & Forms",
    items: [
      {
        icon: "Table2Icon",
        label: "Data Table",
        href: "/datatable",
      },
      {
        icon: "ClipboardListIcon",
        label: "Forms",
        childItems: [
          {
            label: "Form Layouts",
            childItems: [
              { label: "Horizontal", href: "/forms/form-layouts/horizontal" },
              { label: "Vertical", href: "/forms/form-layouts/vertical" },
            ],
          },
          { label: "Form Validation", href: "/forms/form-validation" },
        ],
      },
    ],
  },
  {
    groupLabel: "Pages",
    items: [
      {
        icon: "UserIcon",
        label: "User Profile",
        href: "/pages/user-profile",
      },
      {
        icon: "SettingsIcon",
        label: "User Settings",
        href: "/pages/user-settings",
      },
      {
        icon: "LockIcon",
        label: "Auth Pages",
        childItems: [
          { label: "Login", href: "/pages/auth/login" },
          { label: "Register", href: "/pages/auth/register" },
          { label: "Forgot Password", href: "/pages/auth/forgot-password" },
          { label: "Reset Password", href: "/pages/auth/reset-password" },
          { label: "Two Steps", href: "/pages/auth/two-steps" },
          { label: "Verify Email", href: "/pages/auth/verify-email" },
        ],
      },
      {
        icon: "FileWarningIcon",
        label: "Misc",
        childItems: [{ label: "Error", href: "/pages/misc/error-page" }],
      },
    ],
  },
  {
    groupLabel: "Platform",
    items: [
      {
        icon: "PaletteIcon",
        label: "Theme",
        href: "/theme",
        role: "owner",
      },
    ],
  },
];
