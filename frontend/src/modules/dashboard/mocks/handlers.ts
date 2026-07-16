import { delay, http, HttpResponse } from 'msw'
import { dashboardOverview } from './data'

export const dashboardHandlers = [
  http.get('/api/dashboard/overview', async () => {
    await delay(520)
    return HttpResponse.json(dashboardOverview)
  }),
]
