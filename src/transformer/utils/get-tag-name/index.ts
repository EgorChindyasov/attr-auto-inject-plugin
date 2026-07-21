/**
 * Extract the tag name
 * @param {object} nameNode element object
 */
export const getTagName = (nameNode: unknown): string => {
  if (!nameNode || typeof nameNode !== 'object') return '';

  const { name, namespace, object, property, type } = nameNode as Record<string, unknown>;

  switch (type) {
    case 'Identifier':
    case 'JSXIdentifier':
      return (name as string) || '';

    case 'JSXMemberExpression': {
      const objName = getTagName(object);
      const prop = property as null | Record<string, unknown>;
      const propName = prop?.type === 'JSXIdentifier' ? (prop.name as string) || '' : '';
      return objName ? `${objName}.${propName}` : propName;
    }

    case 'JSXNamespacedName': {
      const ns = namespace as null | Record<string, unknown>;
      const nm = name as null | Record<string, unknown>;
      return `${(ns?.name as string) || ''}:${(nm?.name as string) || ''}`;
    }

    default:
      return '';
  }
};
