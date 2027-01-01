import { REPO_URL } from '../utils/links';
import { CopyrightIcon } from './icons';

export function Footer() {
  return (
    <footer className="xe_footer">
      <CopyrightIcon size={15} /> {new Date().getFullYear()} <a href="https://exerinity.com">exerinity.com</a>. This site
      and Xebrine itself are licensed under the <a href={`${REPO_URL}/blob/trunk/LICENSE`}>MIT License</a>
    </footer>
  );
}
