import { AppProviders } from '@/app/AppProviders'
import { ErrorBoundary } from '@/app/ErrorBoundary'
import { AppRoutes } from '@/app/routes'

export default function App() {
  return (
    <AppProviders>
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
    </AppProviders>
  )
}
