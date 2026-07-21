import { transformCode } from '../index';

describe('transformCode', () => {
  const filename = '/Users/test/project/src/components/Button/index.tsx';

  it('should add data-testid attribute to JSX elements', () => {
    const code = `
      export const Button = () => {
        return <button>Click me</button>;
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).not.toBeNull();
    expect(result?.code).toContain('data-testid=');
    expect(result?.code).toContain('Button.button');
  });

  it('should not add data-testid if it already exists', () => {
    const code = `
      export const Button = () => {
        return <button data-testid="custom-id">Click me</button>;
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).toBeNull();
  });

  it('should use custom attributeName when provided', () => {
    const code = `
      export const Button = () => {
        return <button>Click me</button>;
      };
    `;

    const result = transformCode(code, { attributeName: 'data-custom', filename });

    expect(result).not.toBeNull();
    expect(result?.code).toContain('data-custom=');
    expect(result?.code).not.toContain('data-testid=');
  });

  it('should not add attribute if custom attributeName already exists', () => {
    const code = `
      export const Button = () => {
        return <button data-custom="existing">Click me</button>;
      };
    `;

    const result = transformCode(code, { attributeName: 'data-custom', filename });

    expect(result).toBeNull();
  });

  it('should skip Fragment elements', () => {
    const code = `
      export const Component = () => {
        return (
          <>
            <div>Content</div>
          </>
        );
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).not.toBeNull();
    expect(result?.code).not.toContain('data-testid="Fragment"');
  });

  it('should handle nested elements', () => {
    const code = `
      export const Card = () => {
        return (
          <div>
            <span>Title</span>
            <button>Action</button>
          </div>
        );
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).not.toBeNull();
    expect(result?.code).toContain('Card.div');
    expect(result?.code).toContain('Card.span');
    expect(result?.code).toContain('Card.button');
  });

  it('should handle JSX member expressions', () => {
    const code = `
      export const Component = () => {
        return <React.Fragment>Hello</React.Fragment>;
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).toBeNull();
  });

  it('should handle self-closing tags', () => {
    const code = `
      export const Component = () => {
        return <img src="test.png" />;
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).not.toBeNull();
    expect(result?.code).toContain('data-testid=');
  });

  it('should handle elements with existing attributes', () => {
    const code = `
      export const Button = () => {
        return <button className="btn" onClick={() => {}}>Click</button>;
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).not.toBeNull();
    expect(result?.code).toContain('className="btn"');
    expect(result?.code).toContain('data-testid=');
  });

  it('should add suffix for duplicate IDs', () => {
    const code = `
      export const List = () => {
        return (
          <div>
            <button>First</button>
            <button>Second</button>
          </div>
        );
      };
    `;

    const result = transformCode(code, { filename });

    expect(result).not.toBeNull();
    expect(result?.code).toContain('List.button');
    expect(result?.code).toContain('List.button_1');
  });
});
