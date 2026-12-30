import { EntryList } from '../components/entry_list';
import { UpIcon } from '../components/icons';
import { usePageTitle } from '../hooks/page_title';
import { FEATURE_GROUPS } from './feature_groups';

export function FeaturesPage() {
  usePageTitle('Features');

  return (
    <div className="xe_page">
      <h1 className="xe_page__title">Features</h1>
      {FEATURE_GROUPS.map((group) => (
        <section key={group.id} id={group.id} className="xe_page__section">
          <h2 className="xe_page__heading">{group.label}</h2>
          <EntryList entries={group.entries} />
        </section>
      ))}
      <button type="button" className="xe_btn xe_btn--quiet" onClick={() => window.scrollTo(0, 0)}>
        <UpIcon size={16} />
        Back to top
      </button>
    </div>
  );
}
