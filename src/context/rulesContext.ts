import { createContext, useContext } from 'react'
import type { RuleSet, RuleSetType } from '../data/rules'

export type RulesContextValue = {
  rules: Record<RuleSetType, RuleSet>
  saveRules: (key: RuleSetType, ruleSet: RuleSet) => void
}

export const RulesContext = createContext<RulesContextValue | null>(null)

export function useRules(): RulesContextValue {
  const value = useContext(RulesContext)
  if (!value) {
    throw new Error('useRules must be used inside RulesProvider')
  }
  return value
}