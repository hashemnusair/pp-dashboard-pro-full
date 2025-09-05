import dayjs, { Dayjs } from 'dayjs'
import { useData } from '../state/useData'
import { DEMO_FREEZE_ISO } from './demoConfig'

// Centralized dataset clock for all MTD computations.
// Priority:
// 1) If DEMO_FREEZE_ISO is set (e.g., '2025-08-30T23:59:59Z'), use it
// 2) Else, use latest timestamp from loaded transactions (auto)
// 3) Else, fall back to real time
export function datasetNow(): Dayjs{
  const envFreeze = (import.meta as any).env?.VITE_DEMO_FREEZE_ISO as string | undefined
  const freeze = (envFreeze && String(envFreeze).trim()) ? envFreeze : (DEMO_FREEZE_ISO && String(DEMO_FREEZE_ISO).trim() ? DEMO_FREEZE_ISO : undefined)
  if (freeze) return dayjs(freeze)

  const txns = useData.getState().transactions
  if (txns && txns.length){
    let latest = dayjs(txns[0].created_at)
    for (let i=1;i<txns.length;i++){
      const d = dayjs(txns[i].created_at)
      if (d.isAfter(latest)) latest = d
    }
    return latest
  }

  return dayjs()
}


