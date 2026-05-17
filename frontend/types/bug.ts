export type BugStatus = 'todo' | 'in_progress' | 'review' | 'done'
export type BugPriority = 'low' | 'medium' | 'high' | 'urgent'

export type Bug = {
  id: number
  title: string
  description: string
  status: BugStatus
  priority: BugPriority
  severity: string
  tags: string
  created_at?: string
  updated_at?: string
}
