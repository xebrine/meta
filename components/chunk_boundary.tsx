import { Component, type ReactNode } from 'react';

const chunk_errors = new WeakSet<Error>();

if (!import.meta.env.SSR) {
  window.addEventListener('vite:preloadError', (event) => {
    chunk_errors.add(event.payload);
  });
}

interface ChunkBoundaryProps {
  children: ReactNode;
  reset_key: string;
}

interface ChunkBoundaryState {
  error: Error | null;
}

export class ChunkBoundary extends Component<ChunkBoundaryProps, ChunkBoundaryState> {
  state: ChunkBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ChunkBoundaryState {
    return { error };
  }

  componentDidUpdate(previous_props: ChunkBoundaryProps, previous_state: ChunkBoundaryState) {
    if (previous_state.error && this.state.error && previous_props.reset_key !== this.props.reset_key) {
      this.setState({ error: null });
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (!chunk_errors.has(error)) throw error;
    return (
      <div className="xe_page" role="alert">
        <h1 className="xe_page__title">Couldn't load this page</h1>
        <p className="xe_page__text">Check your connection and try again</p>
        <button type="button" className="xe_btn xe_btn--accent" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }
}
