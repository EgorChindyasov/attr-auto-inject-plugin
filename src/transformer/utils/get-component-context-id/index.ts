import { getClosestScope } from '../get-closest-scope';
import { getNodeName } from '../get-node-name';
import { JSXElementWithParent } from '../types';

/**
 * Generates a unique tracking component context Id for a JSX element based on its component hierarchy.
 * Strips 'render' prefixes and removes consecutive duplicate identifiers.
 * @param {JSXElementWithParent} element the target JSX element object containing parent context
 * @param {string} tagName the HTML/JSX tag name of the target element (e.g., 'button', 'div')
 * @param {string} componentPath fallback path used if no parent identifiers are found
 * @returns {string} dot-separated string representing the element's unique structural path
 */
export const getComponentContextId = (
  element: JSXElementWithParent,
  tagName: string,
  componentPath: string
): string => {
  const parent = element.parent;
  const scope = parent ? getClosestScope(parent) : null;
  const root = scope ? getClosestScope(scope) : null;

  const parentIds = [root, scope, parent]
    .filter(Boolean)
    .map(getNodeName)
    .filter(Boolean) as string[];

  const baseHierarchy = parentIds.length > 0 ? parentIds : [componentPath].filter(Boolean);

  const fullList = [...baseHierarchy, tagName];

  return fullList
    .map((item) => (item.startsWith('render') ? item.replace('render', '') : item))
    .filter((item, idx, array) => idx === 0 || array[idx - 1] !== item)
    .join('.');
};
