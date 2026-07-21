import { extractComponentPath } from '../index';

describe('extractComponentPath', () => {
  it('should extract path from filename with src directory', () => {
    const filename = '/Users/test/project/src/components/Button/index.tsx';
    const result = extractComponentPath(filename);
    expect(result).toBe('components.Button');
  });

  it('should handle nested paths', () => {
    const filename = '/Users/test/project/src/ui/forms/Input/index.tsx';
    const result = extractComponentPath(filename);
    expect(result).toBe('ui.forms.Input');
  });

  it('should handle files without index', () => {
    const filename = '/Users/test/project/src/components/Button.tsx';
    const result = extractComponentPath(filename);
    expect(result).toBe('components');
  });

  it('should handle paths without src', () => {
    const filename = '/Users/test/project/components/Button/index.tsx';
    const result = extractComponentPath(filename);
    expect(result).toBe('.Users.test.project.components.Button');
  });
});
