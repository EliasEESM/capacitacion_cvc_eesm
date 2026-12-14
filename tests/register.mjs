import { registerHooks } from 'node:module';

const HAS_EXTENSION = /\.[cm]?[jt]sx?$/;

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      const relative = specifier.startsWith('./') || specifier.startsWith('../');
      if (!relative || HAS_EXTENSION.test(specifier)) throw error;
      for (const extension of ['.ts', '.tsx']) {
        try {
          return nextResolve(`${specifier}${extension}`, context);
        } catch {
          // Intenta siguiente extensión.
        }
      }
      throw error;
    }
  },
});
