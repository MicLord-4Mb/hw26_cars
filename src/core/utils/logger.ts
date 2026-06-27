const isDev = process.env.NODE_ENV !== 'production';

export const logger = {
  info: (...args: any[]) => {
    if (isDev) console.log('[INFO]:', ...args);
  },
  warn: (...args: any[]) => {
    if (isDev) console.warn('[WARN]:', ...args);
  },
  error: (...args: any[]) => {
    console.error('[ERROR]:', ...args);
  },
};

export function withLoggingProxy<T extends object>(target: T, targetName: string = 'Service'): T {
  return new Proxy(target, {
    get(obj, prop, receiver) {
      const originalValue = Reflect.get(obj, prop, receiver);

      if (typeof originalValue === 'function') {
        return function (this: any, ...args: any[]) {
          logger.info(`[${targetName}] Call method '${String(prop)}'`, args.length ? `with arguments:` : '', ...args);
          const start = Date.now();

          try {
            const result = originalValue.apply(this, args);

            if (result instanceof Promise) {
              return result
                .then(res => {
                  logger.info(`[${targetName}] Method '${String(prop)}' completed successfully ${Date.now() - start}ms`);
                  return res;
                })
                .catch(err => {
                  logger.error(`[${targetName}] Method '${String(prop)}' completed with error ${Date.now() - start}ms`, err);
                  throw err;
                });
            } else {
              logger.info(`[${targetName}] Method '${String(prop)}' completed ${Date.now() - start}ms`);
              return result;
            }
          } catch (err) {
            logger.error(`[${targetName}] Method '${String(prop)}' synchronous error:`, err);
            throw err;
          }
        };
      }

      return originalValue;
    }
  });
}
