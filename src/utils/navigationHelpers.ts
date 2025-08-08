// Navigation utility functions
import type { NavigationItem } from '../data/navigationData';

/**
 * Check if the current page matches a navigation item or any of its submenu items
 * @param item - The navigation item to check (including potential submenu)
 * @param currentPath - The current page path
 * @returns boolean indicating if the current page matches
 */
export function isCurrentPageOrSubmenu(
  item: NavigationItem,
  currentPath: string
): boolean {
  // Check if the main item matches
  if (isCurrentPage(item.href, currentPath)) {
    return true;
  }

  // Check if any submenu item matches
  if (item.submenu && item.submenu.length > 0) {
    return item.submenu.some((subItem) =>
      isCurrentPage(subItem.href, currentPath)
    );
  }

  return false;
}

/**
 * Check if the current page matches a navigation item
 * @param href - The navigation item href
 * @param currentPath - The current page path
 * @returns boolean indicating if the current page matches
 */
export function isCurrentPage(href: string, currentPath: string): boolean {
  if (href === '/') {
    return currentPath === '/';
  }
  return currentPath.startsWith(href);
}

/**
 * Get navigation items with active state
 * @param items - Array of navigation items
 * @param currentPath - Current page path
 * @returns Navigation items with isActive property
 */
export function getNavigationItemsWithActiveState(
  items: NavigationItem[],
  currentPath: string
) {
  return items.map((item) => ({
    ...item,
    isActive: isCurrentPageOrSubmenu(item, currentPath),
    submenu: item.submenu?.map((subItem) => ({
      ...subItem,
      isActive: isCurrentPage(subItem.href, currentPath),
    })),
  }));
}

/**
 * Generate CSS classes for navigation links
 * @param isActive - Whether the link is active
 * @param baseClass - Base CSS class
 * @param activeClass - Active state CSS class
 * @returns Combined CSS classes
 */
export function getNavigationLinkClasses(
  isActive: boolean,
  baseClass = 'nav-link',
  activeClass = 'nav-link--active'
): string {
  return isActive ? `${baseClass} ${activeClass}` : baseClass;
}

/**
 * Get aria-current attribute value for navigation links
 * @param isActive - Whether the link is active
 * @returns aria-current value or undefined
 */
export function getAriaCurrent(isActive: boolean): 'page' | undefined {
  return isActive ? 'page' : undefined;
}
