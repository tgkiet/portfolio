import { Component, type ReactNode } from 'react';

/** React's one justified class component: catches a failed lazy route render. */
export class RouteErrorBoundary extends Component<{ children: ReactNode; language: 'en' | 'vi'; }, { failed: boolean; }> {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  componentDidCatch(error: Error) {
    console.error('Portfolio route failed:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main id="main" className="container route-error" role="alert">
      <h1>{this.props.language === 'vi' ? 'Không thể mở trang này' : 'This page could not be opened'}</h1>
      <p>{this.props.language === 'vi' ? 'Kiểm tra kết nối, sau đó tải lại trang.' : 'Check your connection and reload to try again.'}</p>
      <button type="button" onClick={() => window.location.reload()}>{this.props.language === 'vi' ? 'Tải lại trang' : 'Reload page'}</button>
    </main>;
  }
}
