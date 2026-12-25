import { execFileSync } from 'node:child_process';

// The normal stack ignores the failure-test flags, so a crash test against it would prove nothing.
export function requireTestHooks(...containers) {
  for (const container of containers) {
    const env = JSON.parse(
      execFileSync('docker', ['inspect', container, '--format', '{{json .Config.Env}}'], { encoding: 'utf8' })
    );
    if (!env.includes('ENABLE_TEST_HOOKS=true')) {
      throw new Error(
        `${container} runs without ENABLE_TEST_HOOKS=true. Start the stack with: npm run stack:up:test-hooks`
      );
    }
  }
}
