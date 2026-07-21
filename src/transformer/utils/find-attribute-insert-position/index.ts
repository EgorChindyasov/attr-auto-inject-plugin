import { JSXOpeningElement } from 'oxc-parser';

/**
 * Calculate the index (position) within the source code string where a new attribute can be safely inserted
 * @param {string} code a string containing the entire source code of the file (or component)
 * @param {JSXOpeningElement} openingElement an object from the OXC AST representing the opening tag of a element
 */
export const findAttributeInsertPosition = (
  code: string,
  openingElement: JSXOpeningElement
): number => {
  const lastAttr = openingElement.attributes[openingElement.attributes.length - 1];
  const startPos = lastAttr?.end || openingElement.name.end;

  const slashIdx = code.indexOf('/', startPos);
  const bracketIdx = code.indexOf('>', startPos);

  const validSlash = slashIdx !== -1 && slashIdx < openingElement.end ? slashIdx : Infinity;
  const validBracket = bracketIdx !== -1 && bracketIdx < openingElement.end ? bracketIdx : Infinity;

  const minIdx = Math.min(validSlash, validBracket);
  return minIdx === Infinity ? startPos : minIdx;
};
