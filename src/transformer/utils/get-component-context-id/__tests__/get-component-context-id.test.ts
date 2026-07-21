import { ASTNode, JSXElementWithParent } from '../../types';
import { getComponentContextId } from '../index';

describe('getComponentContextId', () => {
  const createMockElement = (
    parent: ASTNode | null,
    tagName: string = 'div'
  ): JSXElementWithParent => {
    return {
      openingElement: {
        attributes: [],
        end: 10,
        name: { end: 3, name: tagName, start: 0, type: 'Identifier' },
        start: 0,
      },
      parent,
      type: 'JSXElement',
    } as unknown as JSXElementWithParent;
  };

  it('should generate ID from parent hierarchy', () => {
    const root: ASTNode = {
      container: { id: { name: 'MyComponent', type: 'Identifier' } },
      id: { name: 'MyComponent', type: 'Identifier' },
      parent: null,
      type: 'FunctionDeclaration',
    } as unknown as ASTNode;

    const scope: ASTNode = {
      declarations: [{ id: { name: 'MyComponent', type: 'Identifier' } }],
      parent: root,
      type: 'VariableDeclaration',
    } as unknown as ASTNode;

    const parent: ASTNode = {
      container: { key: { name: 'render', type: 'Identifier' } },
      parent: scope,
      type: 'ArrowFunctionExpression',
    } as unknown as ASTNode;

    const element = createMockElement(parent);

    const id = getComponentContextId(element, 'button', 'components.Button');

    expect(id).toContain('MyComponent');
    expect(id).toContain('button');
  });

  it('should remove render prefix from identifiers', () => {
    const root: ASTNode = {
      container: { id: { name: 'renderHeader', type: 'Identifier' } },
      id: { name: 'renderHeader', type: 'Identifier' },
      parent: null,
      type: 'FunctionDeclaration',
    } as unknown as ASTNode;

    const element = createMockElement(root);
    const id = getComponentContextId(element, 'div', '');

    expect(id).toContain('Header');
    expect(id).not.toContain('renderHeader');
  });

  it('should use componentPath as fallback when no identifiers found', () => {
    const root: ASTNode = {
      parent: null,
      type: 'ExpressionStatement',
    } as unknown as ASTNode;

    const element = createMockElement(root);
    const id = getComponentContextId(element, 'div', 'components.Fallback');

    expect(id).toBe('components.Fallback.div');
  });

  it('should handle duplicate consecutive identifiers', () => {
    const root: ASTNode = {
      container: { id: { name: 'Button', type: 'Identifier' } },
      id: { name: 'Button', type: 'Identifier' },
      parent: null,
      type: 'FunctionDeclaration',
    } as unknown as ASTNode;

    const scope: ASTNode = {
      declarations: [{ id: { name: 'Button', type: 'Identifier' } }],
      parent: root,
      type: 'VariableDeclaration',
    } as unknown as ASTNode;

    const parent: ASTNode = {
      container: { key: { name: 'Button', type: 'Identifier' } },
      parent: scope,
      type: 'ArrowFunctionExpression',
    } as unknown as ASTNode;

    const element = createMockElement(parent);
    const id = getComponentContextId(element, 'button', '');

    expect(id).toBe('Button.button');
  });
});
