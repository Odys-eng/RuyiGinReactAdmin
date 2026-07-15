import { delay, http, HttpResponse } from 'msw'
import { dashboardOverview } from './data'

export const handlers = [
  http.get('/api/dashboard/overview', async () => {
    await delay(520)
    return HttpResponse.json(dashboardOverview)
  }),
]
