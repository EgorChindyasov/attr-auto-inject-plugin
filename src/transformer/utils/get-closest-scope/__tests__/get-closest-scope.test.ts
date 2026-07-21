import { ASTNode } from '../../types';
import { getClosestScope } from '../index';

describe('getClosestScope', () => {
  const createNode = (type: string, parent: ASTNode | null = null): ASTNode =>
    ({
      parent,
      type,
    }) as ASTNode;

  describe('null and edge cases', () => {
    it('should return null for null input', () => {
      const result = getClosestScope(null);
      expect(result).toBeNull();
    });

    it('should return null for node without parent', () => {
      const node = createNode('Identifier');
      const result = getClosestScope(node);
      expect(result).toBeNull();
    });

    it('should return null when no scope exists in parent chain', () => {
      const grandParent = createNode('ExpressionStatement');
      const parent = createNode('ExpressionStatement', grandParent);
      const node = createNode('Identifier', parent);

      const result = getClosestScope(node);
      expect(result).toBeNull();
    });
  });

  describe('ArrowFunctionExpression', () => {
    it('should return ArrowFunctionExpression as closest scope', () => {
      const arrowFunc = createNode('ArrowFunctionExpression');
      const callExpr = createNode('CallExpression', arrowFunc);
      const node = createNode('Identifier', callExpr);

      const result = getClosestScope(node);
      expect(result?.type).toBe('ArrowFunctionExpression');
      expect(result).toBe(arrowFunc);
    });
  });

  describe('FunctionExpression', () => {
    it('should return FunctionExpression as closest scope', () => {
      const funcExpr = createNode('FunctionExpression');
      const blockStmt = createNode('BlockStatement', funcExpr);
      const node = createNode('Identifier', blockStmt);

      const result = getClosestScope(node);
      expect(result?.type).toBe('FunctionExpression');
      expect(result).toBe(funcExpr);
    });
  });

  describe('ClassMethod', () => {
    it('should return ClassMethod as closest scope', () => {
      const classMethod = createNode('ClassMethod');
      const blockStmt = createNode('BlockStatement', classMethod);
      const node = createNode('Identifier', blockStmt);

      const result = getClosestScope(node);
      expect(result?.type).toBe('ClassMethod');
      expect(result).toBe(classMethod);
    });
  });

  describe('ClassDeclaration', () => {
    it('should return ClassDeclaration as closest scope', () => {
      const classDecl = createNode('ClassDeclaration');
      const method = createNode('ClassMethod', classDecl);
      const node = createNode('Identifier', method);

      const result = getClosestScope(node);
      expect(result?.type).toBe('ClassMethod');
    });

    it('should return ClassDeclaration when directly nested', () => {
      const classDecl = createNode('ClassDeclaration');
      const node = createNode('PropertyDefinition', classDecl);

      const result = getClosestScope(node);
      expect(result?.type).toBe('ClassDeclaration');
    });
  });

  describe('FunctionDeclaration', () => {
    it('should return FunctionDeclaration as closest scope', () => {
      const funcDecl = createNode('FunctionDeclaration');
      const blockStmt = createNode('BlockStatement', funcDecl);
      const node = createNode('Identifier', blockStmt);

      const result = getClosestScope(node);
      expect(result?.type).toBe('FunctionDeclaration');
      expect(result).toBe(funcDecl);
    });
  });

  describe('VariableDeclaration', () => {
    it('should return VariableDeclaration as closest scope', () => {
      const varDecl = createNode('VariableDeclaration');
      const node = createNode('Identifier', varDecl);

      const result = getClosestScope(node);
      expect(result?.type).toBe('VariableDeclaration');
      expect(result).toBe(varDecl);
    });
  });

  describe('nested scopes', () => {
    it('should return the closest scope in nested functions', () => {
      const outerFunc = createNode('FunctionDeclaration');
      const innerFunc = createNode('FunctionExpression', outerFunc);
      const blockStmt = createNode('BlockStatement', innerFunc);
      const node = createNode('Identifier', blockStmt);

      const result = getClosestScope(node);
      expect(result?.type).toBe('FunctionExpression');
      expect(result).toBe(innerFunc);
    });

    it('should skip non-scope nodes in parent chain', () => {
      const funcDecl = createNode('FunctionDeclaration');
      const blockStmt = createNode('BlockStatement', funcDecl);
      const ifStmt = createNode('IfStatement', blockStmt);
      const nestedBlock = createNode('BlockStatement', ifStmt);
      const node = createNode('Identifier', nestedBlock);

      const result = getClosestScope(node);
      expect(result?.type).toBe('FunctionDeclaration');
      expect(result).toBe(funcDecl);
    });

    it('should handle deep nesting with multiple scope types', () => {
      const classDecl = createNode('ClassDeclaration');
      const classMethod = createNode('ClassMethod', classDecl);
      const arrowFunc = createNode('ArrowFunctionExpression', classMethod);
      const blockStmt = createNode('BlockStatement', arrowFunc);
      const node = createNode('Identifier', blockStmt);

      const result = getClosestScope(node);
      expect(result?.type).toBe('ArrowFunctionExpression');
      expect(result).toBe(arrowFunc);
    });
  });

  describe('JSXElement context', () => {
    it('should find scope when node is inside JSXElement', () => {
      const funcDecl = createNode('FunctionDeclaration');
      const jsxElement = createNode('JSXElement', funcDecl);
      const node = createNode('Identifier', jsxElement);

      const result = getClosestScope(node);
      expect(result?.type).toBe('FunctionDeclaration');
      expect(result).toBe(funcDecl);
    });
  });

  describe('CallExpression context', () => {
    it('should find scope when node is inside CallExpression', () => {
      const arrowFunc = createNode('ArrowFunctionExpression');
      const callExpr = createNode('CallExpression', arrowFunc);
      const node = createNode('Identifier', callExpr);

      const result = getClosestScope(node);
      expect(result?.type).toBe('ArrowFunctionExpression');
      expect(result).toBe(arrowFunc);
    });
  });
});
