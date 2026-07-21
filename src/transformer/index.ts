import MagicString from 'magic-string';
import { parseSync } from 'oxc-parser';

import { extractComponentPath } from './utils/extract-component-path';
import { findAttributeInsertPosition } from './utils/find-attribute-insert-position';
import { getComponentContextId } from './utils/get-component-context-id';
import { getTagName } from './utils/get-tag-name';
import { hasAttribute } from './utils/has-attribute';
import { traverseAndCollectJSX } from './utils/traverse-and-collect-jsx';
import { ASTNode, JSXElementWithParent } from './utils/types';

const IGNORE_DEFAULT = ['Fragment', 'React.Fragment'];
const DEFAULT_ATTRIBUTE_NAME = 'data-testid';

export type TransformOptions = {
  attributeName?: string;
  filename: string;
};

type TransformResult = {
  code: string;
  map: ReturnType<MagicString['generateMap']>;
};

/**
 * Automatic addition of unique attributes
 * @param {string} code a string containing the entire source code of the file (or component)
 * @param {TransformOptions} options configuration object
 */
export const transformCode = (code: string, options: TransformOptions): null | TransformResult => {
  const attributeName = options.attributeName || DEFAULT_ATTRIBUTE_NAME;

  const result = parseSync(options.filename, code, {
    sourceType: 'module',
  });

  if (result.errors.length > 0) {
    throw new Error(`Parse errors: ${result.errors.map(({ message }) => message).join(', ')}`);
  }

  const program = result.program as unknown as ASTNode;
  const elementCounts = new Map<string, number>();
  const magicString = new MagicString(code);
  let hasChanges = false;

  const jsxElements: JSXElementWithParent[] = [];
  traverseAndCollectJSX(program, null, jsxElements);

  const componentPath = extractComponentPath(options.filename);

  for (const element of jsxElements) {
    const openingElement = element.openingElement;
    const name = getTagName(openingElement.name);

    if (!name || IGNORE_DEFAULT.includes(name)) {
      continue;
    }

    if (hasAttribute(openingElement, attributeName)) {
      continue;
    }

    const id = getComponentContextId(element, name, componentPath);
    const count = elementCounts.get(id) || 0;
    const attributeValue = count > 0 ? `${id}_${count}` : id;
    elementCounts.set(id, count + 1);

    const insertPosition = findAttributeInsertPosition(code, openingElement);

    magicString.appendLeft(insertPosition, ` ${attributeName}="${attributeValue}"`);
    hasChanges = true;
  }

  if (!hasChanges) {
    return null;
  }

  return {
    code: magicString.toString(),
    map: magicString.generateMap({ includeContent: true, source: options.filename }),
  };
};
