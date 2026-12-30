import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="xe_page">
      <h1 className="xe_page__title">404</h1>
      <p className="xe_page__text">
        There is nothing here. <Link to="/">Go home</Link>
      </p>
    </div>
  );
}
