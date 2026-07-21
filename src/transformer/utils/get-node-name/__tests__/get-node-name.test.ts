import { ASTNode } from '../../types';
import { getNodeName } from '../index';

describe('getNodeName', () => {
  const createNode = (type: string, props: Record<string, unknown> = {}): ASTNode =>
    ({
      parent: null,
      type,
      ...props,
    }) as ASTNode;

  describe('null and edge cases', () => {
    it('should return empty string for null input', () => {
      const result = getNodeName(null);
      expect(result).toBe('');
    });

    it('should return empty string for unsupported node types', () => {
      const node = createNode('Identifier');
      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when parent is CallExpression', () => {
      const parent = createNode('CallExpression');
      const node = createNode('VariableDeclaration', {
        declarations: [
          {
            id: { name: 'test', type: 'Identifier' },
          },
        ],
        parent,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });

  describe('VariableDeclaration', () => {
    it('should return variable name from first declaration', () => {
      const node = createNode('VariableDeclaration', {
        declarations: [
          {
            id: { name: 'myVariable', type: 'Identifier' },
          },
        ],
      });

      const result = getNodeName(node);
      expect(result).toBe('myVariable');
    });

    it('should return empty string when declarations is empty', () => {
      const node = createNode('VariableDeclaration', {
        declarations: [],
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when declarations is undefined', () => {
      const node = createNode('VariableDeclaration', {
        declarations: undefined,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when id is not Identifier', () => {
      const node = createNode('VariableDeclaration', {
        declarations: [
          {
            id: { properties: [], type: 'ObjectPattern' },
          },
        ],
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when name is empty', () => {
      const node = createNode('VariableDeclaration', {
        declarations: [
          {
            id: { name: '', type: 'Identifier' },
          },
        ],
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });

  describe('FunctionExpression', () => {
    it('should return name from container.id when it is Identifier', () => {
      const node = createNode('FunctionExpression', {
        container: {
          id: { name: 'myFunction', type: 'Identifier' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('myFunction');
    });

    it('should return name from container.key when id is not available', () => {
      const node = createNode('FunctionExpression', {
        container: {
          key: { name: 'myMethod', type: 'Identifier' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('myMethod');
    });

    it('should prefer container.id over container.key', () => {
      const node = createNode('FunctionExpression', {
        container: {
          id: { name: 'funcId', type: 'Identifier' },
          key: { name: 'methodKey', type: 'Identifier' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('funcId');
    });

    it('should return empty string when container is null', () => {
      const node = createNode('FunctionExpression', {
        container: null,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when container.id is not Identifier', () => {
      const node = createNode('FunctionExpression', {
        container: {
          id: { object: {}, property: {}, type: 'MemberExpression' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when name is empty', () => {
      const node = createNode('FunctionExpression', {
        container: {
          id: { name: '', type: 'Identifier' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });

  describe('ArrowFunctionExpression', () => {
    it('should return name from container.id when it is Identifier', () => {
      const node = createNode('ArrowFunctionExpression', {
        container: {
          id: { name: 'arrowFunc', type: 'Identifier' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('arrowFunc');
    });

    it('should return name from container.key when id is not available', () => {
      const node = createNode('ArrowFunctionExpression', {
        container: {
          key: { name: 'handler', type: 'Identifier' },
        },
      });

      const result = getNodeName(node);
      expect(result).toBe('handler');
    });

    it('should return empty string when container is undefined', () => {
      const node = createNode('ArrowFunctionExpression', {
        container: undefined,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });

  describe('ClassMethod', () => {
    it('should return name from key when it is Identifier', () => {
      const node = createNode('ClassMethod', {
        key: { name: 'myMethod', type: 'Identifier' },
      });

      const result = getNodeName(node);
      expect(result).toBe('myMethod');
    });

    it('should return empty string when key is undefined', () => {
      const node = createNode('ClassMethod', {
        key: undefined,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when key is not Identifier', () => {
      const node = createNode('ClassMethod', {
        key: { type: 'StringLiteral', value: 'methodName' },
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when name is empty', () => {
      const node = createNode('ClassMethod', {
        key: { name: '', type: 'Identifier' },
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });

  describe('ClassDeclaration', () => {
    it('should return class name from id', () => {
      const node = createNode('ClassDeclaration', {
        id: { name: 'MyClass', type: 'Identifier' },
      });

      const result = getNodeName(node);
      expect(result).toBe('MyClass');
    });

    it('should return empty string when id is null', () => {
      const node = createNode('ClassDeclaration', {
        id: null,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when id is undefined', () => {
      const node = createNode('ClassDeclaration', {
        id: undefined,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when id is not Identifier', () => {
      const node = createNode('ClassDeclaration', {
        id: { object: {}, property: {}, type: 'MemberExpression' },
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });

  describe('FunctionDeclaration', () => {
    it('should return function name from id', () => {
      const node = createNode('FunctionDeclaration', {
        id: { name: 'myFunction', type: 'Identifier' },
      });

      const result = getNodeName(node);
      expect(result).toBe('myFunction');
    });

    it('should return empty string for anonymous function', () => {
      const node = createNode('FunctionDeclaration', {
        id: null,
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });

    it('should return empty string when id is not Identifier', () => {
      const node = createNode('FunctionDeclaration', {
        id: { object: {}, property: {}, type: 'MemberExpression' },
      });

      const result = getNodeName(node);
      expect(result).toBe('');
    });
  });
});
