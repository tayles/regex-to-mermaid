import { RuleConfigSeverity, type UserConfig } from '@commitlint/types';

// Conventional Commits: the type is enforced, scopes are free-form.
const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      RuleConfigSeverity.Error,
      'always',
      [
        'feat',
        'fix',
        'chore',
        'docs',
        'refactor',
        'test',
        'ci',
        'build',
        'perf',
        'revert',
        'style',
      ],
    ],
    'scope-case': [RuleConfigSeverity.Error, 'always', 'kebab-case'],
    'subject-case': [RuleConfigSeverity.Disabled],
    'body-max-line-length': [RuleConfigSeverity.Disabled],
  },
};

export default config;
