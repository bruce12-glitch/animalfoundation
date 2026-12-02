import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ORGANIZATION_INFO } from '../data/foundationData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error state is handled via the recovery UI below.
  }

  override render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-[#FDF5F7] px-4 py-16">
          <div className="max-w-md w-full bg-white border border-[#F0D9E1] rounded-[24px] p-8 space-y-4">
            <h1 className="text-2xl font-medium text-[#2D1F25]">
              Something interrupted the page
            </h1>
            <p className="text-sm text-[#7A5F6B] leading-relaxed">
              Reload to continue browsing {ORGANIZATION_INFO.name}, or call our 24-hour rescue
              helpline directly at{' '}
              <a
                href={ORGANIZATION_INFO.helplineHref}
                className="font-medium text-[#C43E6B] underline underline-offset-4"
              >
                {ORGANIZATION_INFO.helplineDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#C43E6B] hover:bg-[#A12F56] rounded-full transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
