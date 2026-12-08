"use strict";

/**
 * Netlify Function entry for the Nabda Express API.
 * Routes are rewritten from /api/* → /.netlify/functions/api/:splat
 * (see root netlify.toml). The Express app strips those prefixes.
 */
const { handler } = require("../../api/dist/lambda");

exports.handler = handler;
