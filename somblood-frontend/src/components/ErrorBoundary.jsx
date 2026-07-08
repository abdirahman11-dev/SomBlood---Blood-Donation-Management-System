import { Component } from "react";
import { HeartCrack } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("SomBlood crashed:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pulse-50 text-pulse-500">
            <HeartCrack size={26} />
          </span>
          <h1 className="text-xl font-semibold text-ink-900">Something broke on this page.</h1>
          <p className="max-w-sm text-sm text-ink-500">{this.state.error?.message || "Unknown error."}</p>
          <button onClick={() => window.location.assign("/")} className="btn-primary">
            Back to home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
