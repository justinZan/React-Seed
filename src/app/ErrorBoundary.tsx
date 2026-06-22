import type { ErrorInfo, ReactNode } from 'react'
import { Component } from 'react'

import { PageError } from '@/components/states/PageError'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    error: null
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application error boundary caught an error:', error, errorInfo)
  }

  override render() {
    if (this.state.error) {
      return (
        <PageError
          description={this.state.error.message}
          onRetry={() => {
            this.setState({ error: null })
          }}
          title="Application error"
        />
      )
    }

    return this.props.children
  }
}
