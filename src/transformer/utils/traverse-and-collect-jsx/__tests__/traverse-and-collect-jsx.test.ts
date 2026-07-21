import { ASTNode, JSXElementWithParent } from '../../types';
import { traverseAndCollectJSX } from '../index';

describe('traverseAndCollectJSX', () => {
  const createNode = (type: string, props: Record<string, unknown> = {}): ASTNode =>
    ({
      parent: null,
      type,
      ...props,
    }) as ASTNode;

  it('should handle null node', () => {
    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(null, null, jsxElements);
    expect(jsxElements).toHaveLength(0);
  });

  it('should handle node without JSX', () => {
    const node = createNode('Program', {
      body: [
        createNode('FunctionDeclaration', {
          id: createNode('Identifier', { name: 'test' }),
        }),
      ],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);
    expect(jsxElements).toHaveLength(0);
  });

  it('should collect single JSX element', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const node = createNode('Program', {
      body: [jsxElement],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
    expect(jsxElements[0].type).toBe('JSXElement');
  });

  it('should collect multiple JSX elements', () => {
    const jsxElement1 = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const jsxElement2 = createNode('JSXElement', {
      openingElement: { name: { name: 'span', type: 'JSXIdentifier' } },
    });

    const node = createNode('Program', {
      body: [jsxElement1, jsxElement2],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(2);
  });

  it('should set parent reference for collected JSX elements', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const program = createNode('Program', {
      body: [jsxElement],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(program, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
    expect(jsxElements[0].parent).toBe(program);
  });

  it('should handle nested JSX elements', () => {
    const innerJSX = createNode('JSXElement', {
      openingElement: { name: { name: 'span', type: 'JSXIdentifier' } },
    });

    const outerJSX = createNode('JSXElement', {
      children: [innerJSX],
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const node = createNode('Program', {
      body: [outerJSX],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(2);
  });

  it('should handle JSX inside FunctionDeclaration', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const blockStmt = createNode('BlockStatement', {
      body: [jsxElement],
    });

    const funcDecl = createNode('FunctionDeclaration', {
      body: blockStmt,
    });

    const node = createNode('Program', {
      body: [funcDecl],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
  });

  it('should handle JSX inside ArrowFunctionExpression', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const arrowFunc = createNode('ArrowFunctionExpression', {
      body: jsxElement,
    });

    const node = createNode('Program', {
      body: [arrowFunc],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
  });

  it('should handle JSX inside VariableDeclaration', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const variableDeclarator = createNode('VariableDeclarator', {
      init: jsxElement,
    });

    const varDecl = createNode('VariableDeclaration', {
      declarations: [variableDeclarator],
    });

    const node = createNode('Program', {
      body: [varDecl],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
  });

  it('should handle JSX inside CallExpression', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const callExpr = createNode('CallExpression', {
      arguments: [jsxElement],
    });

    const node = createNode('Program', {
      body: [callExpr],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
  });

  it('should handle complex nested structure', () => {
    const innerJSX1 = createNode('JSXElement', {
      openingElement: { name: { name: 'span', type: 'JSXIdentifier' } },
    });

    const innerJSX2 = createNode('JSXElement', {
      openingElement: { name: { name: 'p', type: 'JSXIdentifier' } },
    });

    const outerJSX = createNode('JSXElement', {
      children: [innerJSX1],
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const blockStmt = createNode('BlockStatement', {
      body: [outerJSX, innerJSX2],
    });

    const funcDecl = createNode('FunctionDeclaration', {
      body: blockStmt,
    });

    const node = createNode('Program', {
      body: [funcDecl],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(3);
  });

  it('should set parent for all traversed nodes', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
    });

    const blockStmt = createNode('BlockStatement', {
      body: [jsxElement],
    });

    const funcDecl = createNode('FunctionDeclaration', {
      body: blockStmt,
    });

    const program = createNode('Program', {
      body: [funcDecl],
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(program, null, jsxElements);

    expect(funcDecl.parent).toBe(program);
    expect(blockStmt.parent).toBe(funcDecl);
    expect(jsxElement.parent).toBe(blockStmt);
  });

  it('should skip parent property during traversal', () => {
    const jsxElement = createNode('JSXElement', {
      openingElement: { name: { name: 'div', type: 'JSXIdentifier' } },
      parent: null,
    });

    const node = createNode('Program', {
      body: [jsxElement],
      parent: null,
    });

    const jsxElements: JSXElementWithParent[] = [];
    traverseAndCollectJSX(node, null, jsxElements);

    expect(jsxElements).toHaveLength(1);
  });
});
