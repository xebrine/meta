import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { get_page_meta } from '../utils/page_meta';

export function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = get_page_meta(pathname).title;
  }, [pathname]);
}
