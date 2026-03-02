import axios from 'axios'
import type { MuralItem, Widget, AnalysisResult, User } from '../types/mural'

const client = axios.create({
  baseURL: '/api',
  withCredentials: true, // send session cookie for Spring Security
})

export const api = {
  getMe(): Promise<User> {
    return client.get<User>('/me').then(r => r.data)
  },

  getMurals(): Promise<MuralItem[]> {
    return client.get<MuralItem[]>('/murals').then(r => r.data)
  },

  getWidgets(muralId: string): Promise<Widget[]> {
    return client.get<Widget[]>(`/murals/${muralId}/widgets`).then(r => r.data)
  },

  analyze(muralId: string, widgets: Widget[]): Promise<AnalysisResult> {
    return client
      .post<AnalysisResult>('/analyze', { muralId, widgets })
      .then(r => r.data)
  },
}
