import { transformCode, type TransformOptions } from '../transformer';
import { BasePluginOptions } from '../types';

import type { LoaderContext } from 'webpack';

export default function webpackLoader(
  this: LoaderContext<BasePluginOptions>,
  code: string
): string | undefined {
  const options = this.getOptions() as BasePluginOptions;
  const { attributeName } = options;
  const filename = this.resourcePath;

  const transformOptions: TransformOptions = {
    attributeName,
    filename,
  };

  const result = transformCode(code, transformOptions);

  if (!result) {
    return code;
  }

  return result.code;
}
