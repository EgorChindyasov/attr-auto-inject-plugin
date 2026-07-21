import { ASTNode, JSXElementWithParent } from '../types';

/**
 * Perform a full top-down traversal of the AST (source code tree), connects nodes to their parents and collects a flat list of all JSX elements
 * @param {ASTNode} node current AST node
 * @param {ASTNode} parent parent node for the current node
 * @param {JSXElementWithParent} jsxElements JSX elements in the tree
 */
export const traverseAndCollectJSX = (
  node: ASTNode | null,
  parent: ASTNode | null,
  jsxElements: JSXElementWithParent[]
): void => {
  if (!node || typeof node !== 'object') return;

  node.parent = parent;

  if (node.type === 'JSXElement') {
    jsxElements.push(node as JSXElementWithParent);
  }

  for (const key of Object.keys(node)) {
    if (key === 'parent') continue;

    const value = node[key];
    const children = Array.isArray(value) ? value : [value];

    for (const child of children) {
      if (child && typeof child === 'object' && 'type' in child) {
        traverseAndCollectJSX(child as ASTNode, node, jsxElements);
      }
    }
  }
};
