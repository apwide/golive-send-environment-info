import { describe, expect, it, vi } from 'vitest'
import { parseInput } from '../src/input'

describe('parseInput (send environment info)', () => {
  it('requires the github token', () => {
    expect(() => parseInput()).toThrow(/githubToken/)
  })

  it('applies defaults when only the mandatory inputs are given', () => {
    vi.stubEnv('INPUT_GITHUBTOKEN', 'gh')
    const input = parseInput()

    expect(input.githubToken).toBe('gh')
    expect(input.deploymentIssueKeysFromCommitHistory).toBe(false)
    expect(input.deploymentSendJiraNotification).toBe(false)
    expect(input.deploymentAddDoneIssuesOfJiraVersion).toBe(false)
    expect(input.deploymentNoFixVersionUpdate).toBe(false)
    expect(input.targetEnvironmentName).toBeUndefined()
    expect(input.environmentAttributes).toBeUndefined()
  })

  it('parses every kind of input', () => {
    vi.stubEnv('INPUT_GITHUBTOKEN', 'gh')
    vi.stubEnv('INPUT_GOLIVETOKEN', 'tok')
    vi.stubEnv('INPUT_TARGETENVIRONMENTID', '12')
    vi.stubEnv('INPUT_TARGETAPPLICATIONNAME', 'Shop')
    vi.stubEnv('INPUT_TARGETAPPLICATIONAUTOCREATE', 'true')
    vi.stubEnv('INPUT_ENVIRONMENTSTATUSNAME', 'Up')
    vi.stubEnv('INPUT_ENVIRONMENTATTRIBUTES', '{"OS":"Linux"}')
    vi.stubEnv('INPUT_DEPLOYMENTVERSIONNAME', '1.2.3')
    vi.stubEnv('INPUT_DEPLOYMENTISSUEKEYS', 'ABC-1, DEF-2')
    vi.stubEnv('INPUT_DEPLOYMENTISSUEKEYSFROMCOMMITHISTORY', 'true')

    expect(parseInput()).toMatchObject({
      goliveToken: 'tok',
      targetEnvironmentId: 12,
      targetApplicationName: 'Shop',
      targetApplicationAutoCreate: true,
      environmentStatusName: 'Up',
      environmentAttributes: { OS: 'Linux' },
      deploymentVersionName: '1.2.3',
      deploymentIssueKeys: ['ABC-1', 'DEF-2'],
      deploymentIssueKeysFromCommitHistory: true
    })
  })

  it('fails on a non numeric id', () => {
    vi.stubEnv('INPUT_GITHUBTOKEN', 'gh')
    vi.stubEnv('INPUT_TARGETENVIRONMENTID', 'abc')
    expect(() => parseInput()).toThrow(/cannot parse number value/)
  })
})
