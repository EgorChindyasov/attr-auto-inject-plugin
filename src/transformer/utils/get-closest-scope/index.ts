import { ASTNode, ASTNodeKind } from '../types';

const SCOPE_TYPES = new Set<ASTNodeKind>([
  'ArrowFunctionExpression',
  'ClassDeclaration',
  'ClassMethod',
  'FunctionDeclaration',
  'FunctionExpression',
  'VariableDeclaration',
]);

/**
 * Searching for the nearest parent node (context) within which the current code is declared
 * @param {ASTNode} node the object representing the current AST node from which to start the upward search
 */
export const getClosestScope = (node: ASTNode | null): ASTNode | null => {
  let current = node?.parent;

  while (current && !SCOPE_TYPES.has(current.type)) {
    current = current.parent;
  }

  return current || null;
};
