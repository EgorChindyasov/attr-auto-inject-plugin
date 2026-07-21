import { ASTNode } from '../types';

const getIdentifierName = (node: unknown): string => {
  const obj = node as null | Record<string, unknown> | undefined;
  if (obj?.type === 'Identifier' && typeof obj.name === 'string') {
    return obj.name;
  }
  return '';
};

/**
 * Extract the text name from various AST nodes based on their type
 * @param {ASTNode} node current AST node
 */
export const getNodeName = (node: ASTNode | null): string => {
  if (!node || node.parent?.type === 'CallExpression') {
    return '';
  }

  const fields = node as Record<string, unknown>;

  switch (node.type) {
    case 'ArrowFunctionExpression':

    case 'FunctionExpression': {
      const container = fields.container as Record<string, unknown> | undefined;
      return getIdentifierName(container?.id) || getIdentifierName(container?.key);
    }
    case 'ClassDeclaration':

    case 'FunctionDeclaration':
      return getIdentifierName(fields.id);

    case 'ClassMethod':
      return getIdentifierName(fields.key);
    case 'VariableDeclaration': {
      const decls = fields.declarations as unknown[];
      const firstDecl = decls?.[0] as Record<string, unknown> | undefined;
      return getIdentifierName(firstDecl?.id);
    }

    default:
      return '';
  }
};
