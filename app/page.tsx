import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import Home from '@/dash/page'
const queryClient = new QueryClient()

export default function Page() {
  return (
    <QueryClientProvider client={ queryClient}>
      <Home />
    </QueryClientProvider>
  )
}
