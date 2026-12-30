import type { Screen } from '../utils/screens';
import { screenPath } from '../utils/screens';

export function ScreenViewer({ screen }: { screen: Screen }) {
  return (
    <a
      className="xe_screen"
      href={screenPath(screen.id)}
      target="_blank"
      rel="noopener noreferrer"
      title="Open full size"
    >
      <img
        key={screen.id}
        src={screenPath(screen.id)}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
      />
    </a>
  );
}
