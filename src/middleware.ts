import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  const url = context.url;
    const host = url.hostname;
      const trusted = host === 'www.luxhair.mx' || host === 'luxhair.mx' || host.endsWith('.wix-vibe-site.com');
        if (context.request.method === 'GET' && url.pathname === '/api/auth/login' && url.protocol === 'http:' && trusted) {
            const secureUrl = new URL(url);
                secureUrl.protocol = 'https:';
                    return next(new Request(secureUrl, context.request));
                      }
                        return next();
                        });
