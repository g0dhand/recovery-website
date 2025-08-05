// Navigation utility functions
import type { NavigationItem } from '../data/navigationData';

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
    isActive: isCurrentPage(item.href, currentPath),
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
