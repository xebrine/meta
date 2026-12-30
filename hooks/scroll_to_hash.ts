import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export function useScrollToHash() {
  const { pathname, hash, key } = useLocation();
  const navigation_type = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigation_type !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key, navigation_type]);
}
