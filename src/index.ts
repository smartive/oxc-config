import type { OxfmtConfig } from 'oxfmt';
import type { OxlintConfig } from 'oxlint';
import { oxlintConfigNext, oxlintConfigReact, oxlintConfigTypescript } from './configs.js';
import { oxfmtConfig } from './format.js';

export type ConfigType = 'typescript' | 'react' | 'nextjs';

export type { OxfmtConfig, OxlintConfig };

/** The Oxlint rule set for the given kind of project, for `oxlint.config.ts`. */
export const config = (type: ConfigType): OxlintConfig => {
  switch (type) {
    case 'typescript':
      return oxlintConfigTypescript();
    case 'react':
      return oxlintConfigReact();
    case 'nextjs':
      return oxlintConfigNext();
    default:
      throw new Error(`Unknown config type: ${type as string}`);
  }
};

/** The Oxfmt configuration, for `oxfmt.config.ts`. */
export const formatConfig = (): OxfmtConfig => oxfmtConfig();
