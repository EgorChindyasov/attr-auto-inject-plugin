import { getTagName } from '../index';

describe('getTagName', () => {
  it('should return name for Identifier node', () => {
    const nameNode = {
      name: 'div',
      type: 'Identifier',
    };

    expect(getTagName(nameNode)).toBe('div');
  });

  it('should return name for JSXIdentifier node', () => {
    const nameNode = {
      name: 'MyComponent',
      type: 'JSXIdentifier',
    };

    expect(getTagName(nameNode)).toBe('MyComponent');
  });

  it('should return empty string for Identifier with no name', () => {
    const nameNode = {
      name: '',
      type: 'Identifier',
    };

    expect(getTagName(nameNode)).toBe('');
  });

  it('should handle JSXMemberExpression node', () => {
    const nameNode = {
      object: {
        name: 'Components',
        type: 'JSXIdentifier',
      },
      property: {
        name: 'Button',
        type: 'JSXIdentifier',
      },
      type: 'JSXMemberExpression',
    };

    expect(getTagName(nameNode)).toBe('Components.Button');
  });

  it('should handle nested JSXMemberExpression node', () => {
    const nameNode = {
      object: {
        object: {
          name: 'UI',
          type: 'JSXIdentifier',
        },
        property: {
          name: 'Components',
          type: 'JSXIdentifier',
        },
        type: 'JSXMemberExpression',
      },
      property: {
        name: 'Button',
        type: 'JSXIdentifier',
      },
      type: 'JSXMemberExpression',
    };

    expect(getTagName(nameNode)).toBe('UI.Components.Button');
  });

  it('should handle JSXMemberExpression with invalid property type', () => {
    const nameNode = {
      object: {
        name: 'Components',
        type: 'JSXIdentifier',
      },
      property: {
        name: 'Button',
        type: 'Identifier',
      },
      type: 'JSXMemberExpression',
    };

    expect(getTagName(nameNode)).toBe('Components.');
  });

  it('should handle JSXMemberExpression when object returns empty string', () => {
    const nameNode = {
      object: {
        type: 'UnknownType',
      },
      property: {
        name: 'Button',
        type: 'JSXIdentifier',
      },
      type: 'JSXMemberExpression',
    };

    expect(getTagName(nameNode)).toBe('Button');
  });

  it('should handle JSXNamespacedName node', () => {
    const nameNode = {
      name: {
        name: 'circle',
        type: 'JSXIdentifier',
      },
      namespace: {
        name: 'svg',
        type: 'JSXIdentifier',
      },
      type: 'JSXNamespacedName',
    };

    expect(getTagName(nameNode)).toBe('svg:circle');
  });

  it('should handle JSXNamespacedName with empty namespace', () => {
    const nameNode = {
      name: {
        name: 'circle',
        type: 'JSXIdentifier',
      },
      namespace: {
        name: '',
        type: 'JSXIdentifier',
      },
      type: 'JSXNamespacedName',
    };

    expect(getTagName(nameNode)).toBe(':circle');
  });

  it('should handle JSXNamespacedName with empty name', () => {
    const nameNode = {
      name: {
        name: '',
        type: 'JSXIdentifier',
      },
      namespace: {
        name: 'svg',
        type: 'JSXIdentifier',
      },
      type: 'JSXNamespacedName',
    };

    expect(getTagName(nameNode)).toBe('svg:');
  });

  it('should return empty string for unknown node type', () => {
    const nameNode = {
      type: 'UnknownType',
    };

    expect(getTagName(nameNode)).toBe('');
  });

  it('should return empty string for empty object', () => {
    expect(getTagName({})).toBe('');
  });
});
