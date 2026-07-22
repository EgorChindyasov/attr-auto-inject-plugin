import { createUnplugin } from 'unplugin';

import { transformCode, type TransformOptions } from './transformer';
import { BasePluginOptions } from './types';

const unpluginAttrAutoInject = createUnplugin<BasePluginOptions>((options) => {
  const attributeName = options.attributeName;

  return {
    enforce: 'pre',
    name: 'attr-auto-inject-plugin',

    transform(code: string, id: string) {
      try {
        const transformOptions: TransformOptions = {
          attributeName,
          filename: id,
        };

        const result = transformCode(code, transformOptions);

        if (!result) return null;

        return {
          code: result.code,
          map: result.map,
        };
      } catch (error) {
        console.error(`Error transforming ${id}:`, error);
        return null;
      }
    },

    transformInclude(id: string): boolean {
      return /\.[jt]sx$/.test(id) && !id.includes('node_modules');
    },
  };
});

export const attrAutoInjectRspack = unpluginAttrAutoInject.rspack;
export const attrAutoInjectVite = unpluginAttrAutoInject.vite;
