import type { Session } from './sessions'

export type RuleMode = 'allowlist' | 'blocklist'
export type RuleSetType = 'activity' | 'examination'

export type RuleSet = {
  mode: RuleMode
  apps: string[]
  websites: string[]
}

export const initialRules: Record<RuleSetType, RuleSet> = {
  activity: {
    mode: 'blocklist',
    apps: ['game.exe', 'chat-app.exe'],
    websites: ['games.example.com'],
  },
  examination: {
    mode: 'allowlist',
    apps: ['code.exe', 'notepad.exe'],
    websites: ['docs.example.com'],
  },
}

export function ruleKeyFor(type: Session['type']): RuleSetType {
  return type === 'Laboratory Examination' ? 'examination' : 'activity'
}

export function describeRuleSet(key: RuleSetType, set: RuleSet): string {
  const label = set.mode === 'allowlist' ? 'Allowlist' : 'Blocklist'
  const apps = `${set.apps.length} ${
    set.apps.length === 1 ? 'application' : 'applications'
  }`
  const sites = `${set.websites.length} ${
    set.websites.length === 1 ? 'website' : 'websites'
  }`
  const tail =
    key === 'activity'
      ? 'Edit these in Application Rules.'
      : 'Locked after the session starts.'
  return `${label}: ${apps}, ${sites}. ${tail}`
}