export interface Note {
  id: number
  title: string
  content: string
  createdAt: string
  starred: boolean
}

export const notes: Note[] = []
