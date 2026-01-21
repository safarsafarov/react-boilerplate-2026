// Common types used throughout the application

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface ApiResponse<T> {
  data: T
  message: string
  status: number
}

export type Theme = 'light' | 'dark' | 'system'

export interface PaginationParams {
  page: number
  limit: number
}
