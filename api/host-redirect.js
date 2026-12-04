// Sends visitors on the old address (gjs-property-search.vercel.app) to the same
// page on https://listings.gjsdillon.co.uk with a permanent (301) redirect, keeping
// the path and any query string. vercel.json only routes requests for the old
// host here; /api/* is left out so forms and the maps key keep working on both.

const { SITE_ORIGIN } = require('../lib/listing-seo');

function target(req) {
  const q = Object.assign({}, req.query || {});
  let path = String(q.__path || '');
  delete q.__path;
  path = '/' + path.replace(/^\/+/, '');
  if (/^\/(index\.html)?$/.test(path)) path = '/';
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(q)) {
    (Array.isArray(v) ? v : [v]).forEach(x => qs.append(k, x));
  }
  const s = qs.toString();
  return SITE_ORIGIN + path + (s ? '?' + s : '');
}

module.exports = (req, res) => {
  res.statusCode = 301;
  res.setHeader('Location', target(req));
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.end();
};

module.exports.target = target;
