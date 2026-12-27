// 运行时探针用的 Fastify 包装：照常创建真实的 Fastify 实例并注册路由，
// 但 listen() 不绑定端口，只等 ready 后把路由表交给探针。
import RealFastify from 'fastify';

export const captured = { routes: [], listened: false };
globalThis.__arkProbe = captured;

export default function Fastify(options = {}) {
  const app = RealFastify({ ...options, logger: false });
  app.addHook('onRoute', (route) => {
    const methods = Array.isArray(route.method) ? route.method : [route.method];
    for (const method of methods) captured.routes.push({ method, url: route.url });
  });
  app.listen = async () => {
    await app.ready();
    captured.listened = true;
    return 'probe://not-listening';
  };
  return app;
}
