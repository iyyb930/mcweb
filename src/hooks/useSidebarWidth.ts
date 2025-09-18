import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook that manages sidebar width based on current route and manual toggle
 * 
 * Rules:
 * - /create page: Always collapsed (80px)
 * - All other pages: Expanded by default (210px), but can be manually toggled
 */
export const useSidebarWidth = () => {
  const location = useLocation();
  const [manualCollapsed, setManualCollapsed] = useState(false);
  
  // Force collapse on create page, allow manual toggle on other pages
  const isCreatePage = location.pathname === '/create';
  const isCollapsed = isCreatePage ? true : manualCollapsed;
  
  // Reset manual state when leaving create page
  useEffect(() => {
    if (!isCreatePage && manualCollapsed) {
      // Optional: auto-expand when leaving create page
    }
  }, [isCreatePage, manualCollapsed]);
  
  const toggleCollapsed = () => {
    if (!isCreatePage) {
      setManualCollapsed(!manualCollapsed);
    }
  };
  
  return {
    isCollapsed,
    width: isCollapsed ? '60px' : '210px',
    widthClass: isCollapsed ? 'w-[60px]' : 'w-[210px]',
    toggleCollapsed,
    canToggle: !isCreatePage
  };
};