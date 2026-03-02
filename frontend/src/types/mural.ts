export interface MuralItem {
  id: string
  title: string
  workspaceId: string
  roomId: string
  createdOn: number
  updatedOn: number
  thumbnailUrl?: string
}

export interface Widget {
  id: string
  type: string
  text?: string
  x: number
  y: number
  width: number
  height: number
  style?: {
    backgroundColor?: string
    fontFamily?: string
    fontSize?: number
    textColor?: string
  }
}

export interface AnalysisResult {
  summary: string
  themes: string[]
  keyInsights: string[]
}

export interface User {
  id: string
  name: string
  email: string
}
