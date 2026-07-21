import * as path from 'path';

/**
 * Extracts the component path from the file name.
 *
 * Example: /path/to/src/components/Button/index.tsx -> components.Button
 *
 *  @param {string} filename component path derived from the filename
 */
export const extractComponentPath = (filename: string): string => {
  const dirname = path.dirname(filename);
  const parts = dirname.split(/[\/\\]/);

  const srcIndex = parts.indexOf('src');
  const relevantParts = srcIndex >= 0 ? parts.slice(srcIndex + 1) : parts;

  if (relevantParts[relevantParts.length - 1] === 'index') {
    relevantParts.pop();
  }

  return relevantParts.join('.');
};
