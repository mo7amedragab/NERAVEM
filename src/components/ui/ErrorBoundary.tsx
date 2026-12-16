import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#000000] px-6 text-center text-[#FFFFFF]">
          <div className="max-w-md space-y-5 rounded-[22px] border border-white/15 bg-[#050810] p-8">
            <p className="font-mono-tech text-xs tracking-wider text-[#60A5FA]">NERAVEM</p>
            <h1 className="text-xl font-semibold">
              Something went wrong / حدث خطأ غير متوقع
            </h1>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              Please reload the page to restore your session safely.
              <br />
              يرجى إعادة تحميل الصفحة لاستعادة الجلسة بشكل آمن.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="nv-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Reload / إعادة التحميل
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
