export type MaterialFile = {
  id: string
  name: string
}

export const instructorMessage =
  'Read the instructions file, then complete the task. Submit your file when you are done.'

export const materialFiles: MaterialFile[] = [
  { id: 'MAT-001', name: 'instructions.pdf' },
  { id: 'MAT-002', name: 'data.zip' },
]