export type EventKind =
  | 'Session started'
  | 'Session ended'
  | 'Student signed in'
  | 'Violation detected'
  | 'Response issued'
  | 'Workstation disconnected'

export type EventRecord = {
  id: string
  sessionId: string
  detected: string
  recorded: string | null
  workstation: string | null
  student: string | null
  kind: EventKind
  label: string
  details: string | null
}

export type SessionOption = {
  id: string
  label: string
  name: string
}

export type UsageRecord = {
  id: string
  workstation: string
  account: string
  signedIn: string
  signedOut: string
  daysAgo: number
}

export const sessionOptions: SessionOption[] = [
  { id: 'SES-001', label: 'Activity 1 (your session)', name: 'Activity 1' },
  { id: 'SES-000', label: 'Lab Activity 0 (your session)', name: 'Lab Activity 0' },
  { id: 'SES-002', label: 'Quiz 1 (your session)', name: 'Quiz 1' },
]

export const eventRecords: EventRecord[] = [
  {
    id: 'EV-001',
    sessionId: 'SES-001',
    detected: '10:00:00',
    recorded: '10:00:01',
    workstation: null,
    student: null,
    kind: 'Session started',
    label: 'Session started',
    details: 'Started by Instructor A',
  },
  {
    id: 'EV-002',
    sessionId: 'SES-001',
    detected: '10:01:12',
    recorded: '10:01:13',
    workstation: 'PC-01',
    student: 'Student A',
    kind: 'Student signed in',
    label: 'Student signed in',
    details: 'Signed in as SAMPLE-0001',
  },
  {
    id: 'EV-003',
    sessionId: 'SES-001',
    detected: '10:01:40',
    recorded: '10:01:41',
    workstation: 'PC-03',
    student: 'Student C',
    kind: 'Student signed in',
    label: 'Student signed in',
    details: 'Signed in as SAMPLE-0003',
  },
  {
    id: 'EV-004',
    sessionId: 'SES-001',
    detected: '10:42:05',
    recorded: '10:42:06',
    workstation: 'PC-03',
    student: 'Student C',
    kind: 'Violation detected',
    label: 'Violation detected: game.exe',
    details: 'game.exe is on the blocklist',
  },
  {
    id: 'EV-005',
    sessionId: 'SES-001',
    detected: '10:44:10',
    recorded: '10:44:11',
    workstation: 'PC-03',
    student: 'Student C',
    kind: 'Response issued',
    label: 'Response issued: Issue Warning',
    details: 'A warning was sent to PC-03',
  },
  {
    id: 'EV-006',
    sessionId: 'SES-001',
    detected: '10:46:05',
    recorded: '10:46:06',
    workstation: 'PC-04',
    student: 'Student D',
    kind: 'Workstation disconnected',
    label: 'Workstation disconnected',
    details: 'The connection to PC-04 was lost',
  },
  {
    id: 'EV-007',
    sessionId: 'SES-000',
    detected: '09:00:00',
    recorded: '09:00:01',
    workstation: null,
    student: null,
    kind: 'Session started',
    label: 'Session started',
    details: 'Started by Instructor A',
  },
  {
    id: 'EV-008',
    sessionId: 'SES-000',
    detected: '09:01:10',
    recorded: '09:01:11',
    workstation: 'PC-01',
    student: 'Student A',
    kind: 'Student signed in',
    label: 'Student signed in',
    details: null,
  },
  {
    id: 'EV-009',
    sessionId: 'SES-000',
    detected: '10:30:00',
    recorded: '10:30:01',
    workstation: null,
    student: null,
    kind: 'Session ended',
    label: 'Session ended',
    details: 'Ended by Instructor A',
  },
]

export const usageRecords: UsageRecord[] = [
  {
    id: 'US-001',
    workstation: 'PC-01',
    account: 'SAMPLE-0001 Student A',
    signedIn: 'Today 10:01',
    signedOut: 'Still signed in',
    daysAgo: 0,
  },
  {
    id: 'US-002',
    workstation: 'PC-01',
    account: 'SAMPLE-0009 Student I',
    signedIn: 'Nov 10, 13:05',
    signedOut: 'Nov 10, 14:50',
    daysAgo: 19,
  },
  {
    id: 'US-003',
    workstation: 'PC-01',
    account: 'SAMPLE-0001 Student A',
    signedIn: 'Nov 11, 10:01',
    signedOut: 'Nov 11, 11:42',
    daysAgo: 18,
  },
  {
    id: 'US-004',
    workstation: 'PC-03',
    account: 'SAMPLE-0003 Student C',
    signedIn: 'Today 10:01',
    signedOut: 'Still signed in',
    daysAgo: 0,
  },
  {
    id: 'US-005',
    workstation: 'PC-03',
    account: 'SAMPLE-0003 Student C',
    signedIn: 'Nov 24, 09:03',
    signedOut: 'Nov 24, 10:40',
    daysAgo: 5,
  },
]