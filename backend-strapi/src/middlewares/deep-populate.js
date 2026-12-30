'use strict';

/**
 * Custom Strapi 5 Deep-Populate Middleware
 * Automatically resolves `populate=*` (or `populate=deep`) on `/api/pages`,
 * `/api/global-setting`, `/api/products`, `/api/crop-solutions`,
 * `/api/product-categories`, `/api/blog-and-medias`, and `/api/board-members`
 * so Dynamic Zones, nested components, media URLs, and relations return in ONE request.
 */

const SKIP_FIELDS = new Set([
  'createdBy',
  'updatedBy',
  'localizations',
  'createdAt',
  'updatedAt',
  'publishedAt',
]);

function buildPopulate(strapi, uid, depth = 0, maxDepth = 4, visited = new Set()) {
  if (depth >= maxDepth || visited.has(uid)) return true;
  const schema = strapi.contentTypes[uid] || strapi.components[uid];
  if (!schema || !schema.attributes) return true;

  const nextVisited = new Set(visited);
  nextVisited.add(uid);

  const populate = {};

  for (const [key, attr] of Object.entries(schema.attributes)) {
    if (SKIP_FIELDS.has(key)) continue;

    if (attr.type === 'media') {
      populate[key] = true;
    } else if (attr.type === 'component') {
      const nested = buildPopulate(strapi, attr.component, depth + 1, maxDepth, nextVisited);
      populate[key] = nested === true || Object.keys(nested).length === 0 ? true : { populate: nested };
    } else if (attr.type === 'dynamiczone' && Array.isArray(attr.components)) {
      const on = {};
      for (const compUid of attr.components) {
        const nested = buildPopulate(strapi, compUid, depth + 1, maxDepth, nextVisited);
        on[compUid] = nested === true || Object.keys(nested).length === 0 ? { populate: '*' } : { populate: nested };
      }
      populate[key] = { on };
    } else if (attr.type === 'relation' && attr.target && depth < 2) {
      const targetSchema = strapi.contentTypes[attr.target];
      if (targetSchema && !attr.target.startsWith('admin::') && !attr.target.startsWith('plugin::')) {
        const relPopulate = {};
        for (const [rKey, rAttr] of Object.entries(targetSchema.attributes || {})) {
          if (rAttr.type === 'media' || rAttr.type === 'component') {
            relPopulate[rKey] = true;
          }
        }
        populate[key] = Object.keys(relPopulate).length > 0 ? { populate: relPopulate } : true;
      }
    }
  }

  return populate;
}

const ROUTE_UID_MAP = {
  '/api/pages': 'api::page.page',
  '/api/global-setting': 'api::global-setting.global-setting',
  '/api/products': 'api::product.product',
  '/api/product-categories': 'api::product-category.product-category',
  '/api/crop-solutions': 'api::crop-solution.crop-solution',
  '/api/blog-and-medias': 'api::blog-and-media.blog-and-media',
  '/api/board-members': 'api::board-member.board-member',
};

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    if (ctx.method === 'GET' && ctx.path.startsWith('/api/')) {
      const wantsDeep =
        ctx.query?.populate === '*' ||
        ctx.query?.populate === 'deep' ||
        (typeof ctx.query?.populate === 'undefined' && config?.defaultDeep !== false);

      if (wantsDeep) {
        const matchEntry = Object.entries(ROUTE_UID_MAP).find(
          ([prefix]) => ctx.path === prefix || ctx.path.startsWith(`${prefix}/`)
        );
        if (matchEntry) {
          const [, uid] = matchEntry;
          const deepPopulate = buildPopulate(strapi, uid, 0, 4);
          if (deepPopulate && typeof deepPopulate === 'object' && Object.keys(deepPopulate).length > 0) {
            ctx.query.populate = deepPopulate;
          }
        }
      }
    }

    await next();
  };
};
