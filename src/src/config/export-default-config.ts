import fs from 'fs';
import path from 'path';
import { logDebug } from '../logger.js';
import { Config } from './config.js';
import { templateConfig } from './default-config.js';

export function exportTemplateConfig(directory: string): Config {
  const emptyConfig = templateConfig();
  fs.writeFileSync(
    path.resolve(directory, '.csprc'),
    JSON.stringify(emptyConfig, null, 2)
  );
  logDebug('Created empty config file at .csprc');
  return emptyConfig;
}
