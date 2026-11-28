import { useState } from 'react'
import type { ReactNode } from 'react'
import { initialRules } from '../data/rules'
import type { RuleSet, RuleSetType } from '../data/rules'
import { RulesContext } from './rulesContext'

export function RulesProvider({ children }: { children: ReactNode }) {
  const [rules, setRules] = useState<Record<RuleSetType, RuleSet>>(initialRules)

  function saveRules(key: RuleSetType, ruleSet: RuleSet) {
    setRules({ ...rules, [key]: ruleSet })
  }

  return (
    <RulesContext.Provider value={{ rules, saveRules }}>
      {children}
    </RulesContext.Provider>
  )
}