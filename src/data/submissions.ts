export type SubmittedFile = {
  name: string
  time: string
}

export type SubmissionRow = {
  id: string
  student: string
  files: SubmittedFile[]
}

export const initialSubmissions: SubmissionRow[] = [
  {
    id: 'SUB-A',
    student: 'Student A',
    files: [{ name: 'output_a.docx', time: '10:58' }],
  },
  {
    id: 'SUB-B',
    student: 'Student B',
    files: [],
  },
  {
    id: 'SUB-C',
    student: 'Student C',
    files: [
      { name: 'output_c_draft.docx', time: '10:49' },
      { name: 'output_c.docx', time: '11:02' },
    ],
  },
  {
    id: 'SUB-D',
    student: 'Student D',
    files: [],
  },
  {
    id: 'SUB-E',
    student: 'Student E',
    files: [],
  },
]