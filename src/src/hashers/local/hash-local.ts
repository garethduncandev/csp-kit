import type { CheerioAPI } from 'cheerio';
import fs from 'fs';
import path from 'path';
import { HashResult } from '../hash-result.js';
import { hashString } from '../string/hash-string.js';
import { SHA } from '../sha.js';
import { extractLocalResources } from './extract-local.js';

export function hashLocalResources(
  resourceType: 'script' | 'style',
  parsedHtmlContent: CheerioAPI,
  sha: SHA,
  htmlFilePath: string,
  rootDir: string
): HashResult[] {
  const hashes: HashResult[] = [];

  const localResources = extractLocalResources(parsedHtmlContent, resourceType);
  for (const resource of localResources) {
    let absoluteFilePath: string;
    if (resource.url.startsWith('/')) {
      absoluteFilePath = path.join(rootDir, resource.url);
    } else {
      const relativePath = path.join(path.dirname(htmlFilePath), resource.url);
      absoluteFilePath = fs.existsSync(relativePath)
        ? relativePath
        : path.join(rootDir, resource.url);
    }
    const fileContent = fs.readFileSync(absoluteFilePath, 'utf-8');
    const resourceHash = hashString(fileContent, sha);
    hashes.push({
      src: resource.url,
      hash: resourceHash,
      resourceLocation: 'local',
      resourceType: resource.resourceType,
      domain: 'self',
    });
  }
  return hashes;
}
