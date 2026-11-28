import { workstations } from './workstations'

export type DeliveryStatus = 'not-sent' | 'sending' | 'delivered' | 'failed'

export type DeliveryRow = {
  workstationId: string
  studentName: string
  status: DeliveryStatus
  reason: string
  attempts: number
}

export const initialDeliveryRows: DeliveryRow[] = workstations
  .filter((w) => w.studentName !== null)
  .map(
    (w): DeliveryRow => ({
      workstationId: w.id,
      studentName: w.studentName ?? '',
      status: 'not-sent',
      reason: '',
      attempts: 0,
    }),
  )