import { JSXOpeningElement } from 'oxc-parser';

export type ASTNode = Record<string, unknown> & {
  parent: ASTNode | null;
  type: ASTNodeKind;
};

export type ASTNodeKind =
  | 'ArrowFunctionExpression'
  | 'CallExpression'
  | 'ClassDeclaration'
  | 'ClassMethod'
  | 'FunctionDeclaration'
  | 'FunctionExpression'
  | 'Identifier'
  | 'JSXElement'
  | 'VariableDeclaration';

export type JSXElementWithParent = Record<string, unknown> & {
  openingElement: JSXOpeningElement;
  parent: ASTNode | null;
  type: 'JSXElement';
};
