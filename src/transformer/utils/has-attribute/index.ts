import { JSXOpeningElement } from 'oxc-parser';

/**
 * Checking whether an element has an attribute with a specific name
 * @param {JSXOpeningElement} openingElement opening tag object
 * @param {string} attributeName attribute name
 */
export const hasAttribute = (openingElement: JSXOpeningElement, attributeName: string): boolean => {
  return openingElement.attributes.some((attr) => {
    if (attr.type !== 'JSXAttribute') return false;

    const { name } = attr;

    return name.type === 'JSXIdentifier' && name.name === attributeName;
  });
};
