import { JSXOpeningElement } from 'oxc-parser';

import { hasAttribute } from '../index';

describe('hasAttribute', () => {
  const createOpeningElement = (attributes: unknown[]) => {
    return {
      attributes,
      end: 10,
      name: { end: 3, name: 'div', start: 0, type: 'JSXIdentifier' },
      start: 0,
    } as unknown as JSXOpeningElement;
  };

  it('should return true when attribute exists', () => {
    const openingElement = createOpeningElement([
      {
        name: { name: 'data-testid', type: 'JSXIdentifier' },
        type: 'JSXAttribute',
      },
    ]);

    const result = hasAttribute(openingElement, 'data-testid');
    expect(result).toBe(true);
  });

  it('should return false when attribute does not exist', () => {
    const openingElement = createOpeningElement([
      {
        name: { name: 'className', type: 'JSXIdentifier' },
        type: 'JSXAttribute',
      },
    ]);

    const result = hasAttribute(openingElement, 'data-testid');
    expect(result).toBe(false);
  });

  it('should return false for empty attributes', () => {
    const openingElement = createOpeningElement([]);
    const result = hasAttribute(openingElement, 'data-testid');
    expect(result).toBe(false);
  });
});
