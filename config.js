'use strict';
let parsed = [];
try { parsed = JSON.parse(process.env.CLIENTS_JSON || '[]'); } catch (e) { parsed = []; }
if (!Array.isArray(parsed)) parsed = parsed && typeof parsed === 'object' ? [parsed] : [];
// Former clients: never pulled, exported or uploaded, even while their entry is still in CLIENTS_JSON.
const OFFBOARDED = ['hoq']; // House of Qalakari, left 30 Dec 2026
const isOffboarded = (name) => OFFBOARDED.includes(String(name || '').trim().toLowerCase());
module.exports = {
  isOffboarded,
  shopifyApiVersion: process.env.SHOPIFY_API_VERSION || '2025-01',
  timezoneOffset: process.env.TZ_OFFSET || '+05:30',
  clients: parsed.filter(c => c && c.enabled !== false && !isOffboarded(c.name))
};
