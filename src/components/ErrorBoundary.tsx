import type { ReactNode } from "react";
import { Component } from "react";
export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <main className="container public-page">
          <div className="panel">
            <div className="eyebrow">RITUSENSE</div>
            <h1>Let’s reopen your journal.</h1>
            <p className="muted">
              This view could not be opened. Your saved records have not been
              deleted. Check storage permissions, then reload the app.
            </p>
            <button
              className="btn btn-primary top-gap"
              onClick={() => location.assign("/")}
            >
              Return to RituSense
            </button>
          </div>
        </main>
      );
    return this.props.children;
  }
}
