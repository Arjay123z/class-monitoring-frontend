import type { ReactNode } from 'react'
import { initialRules } from '../data/rules'
import type { RuleSet, RuleSetType } from '../data/rules'
import { RulesContext } from './rulesContext'
import { usePersistentState } from '../hooks/usePersistentState'

export function RulesProvider({ children }: { children: ReactNode }) {
    const [rules, setRules] = usePersistentState<Record<RuleSetType, RuleSet>>('rules', initialRules)
  function saveRules(key: RuleSetType, ruleSet: RuleSet) {
    setRules({ ...rules, [key]: ruleSet })
  }

  return (
    <RulesContext.Provider value={{ rules, saveRules }}>
      {children}
    </RulesContext.Provider>
  )
}