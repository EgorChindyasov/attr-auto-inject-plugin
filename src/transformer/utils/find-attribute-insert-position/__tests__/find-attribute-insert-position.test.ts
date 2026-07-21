import { JSXOpeningElement } from 'oxc-parser';

import { findAttributeInsertPosition } from '../index';

describe('findAttributeInsertPosition', () => {
  const createOpeningElement = (
    nameEnd: number,
    attributesEnd: null | number,
    elementEnd: number
  ) => {
    const attributes = attributesEnd ? [{ end: attributesEnd }] : [];

    return {
      attributes,
      end: elementEnd,
      name: { end: nameEnd },
    } as unknown as JSXOpeningElement;
  };

  it('should return position before /> for self-closing tags', () => {
    const code = '<div />';
    const openingElement = createOpeningElement(4, null, 7);

    const result = findAttributeInsertPosition(code, openingElement);
    expect(result).toBe(5);
  });

  it('should return position before > for regular tags', () => {
    const code = '<div>';
    const openingElement = createOpeningElement(4, null, 5);

    const result = findAttributeInsertPosition(code, openingElement);
    expect(result).toBe(4);
  });

  it('should start from last attribute position', () => {
    const code = '<div className="test">';
    const openingElement = createOpeningElement(4, 19, 20);

    const result = findAttributeInsertPosition(code, openingElement);
    expect(result).toBe(19);
  });
});
