import { useEffect } from 'react';

const SUFFIX = 'Xebrine';

export function usePageTitle(page?: string) {
  const title = page ? `${page} / ${SUFFIX}` : SUFFIX;
  useEffect(() => {
    document.title = title;
  }, [title]);
}
