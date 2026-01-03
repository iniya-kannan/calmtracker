import React, { Component, ReactNode } from 'react';
import { useAuth } from '@/contexts/auth-context';
import Login from '@/pages/login';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props & { logout: () => void }, State> {
  constructor(props: Props & { logout: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    
    // If it's an authentication error, logout the user
    if (error.message === 'Unauthorized') {
      this.props.logout();
    }
  }

  render() {
    if (this.state.hasError) {
      // If it's an authentication error, show login
      if (this.state.error?.message === 'Unauthorized') {
        return <Login />;
      }

      // For other errors, show a fallback UI
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Something went wrong
            </h2>
            <p className="text-gray-600 mb-4">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-lg"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Wrapper component to provide logout function
export default function ErrorBoundaryWrapper({ children }: Props) {
  const { logout } = useAuth();
  return <ErrorBoundary logout={logout}>{children}</ErrorBoundary>;
}







