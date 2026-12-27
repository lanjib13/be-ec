import { existsSync, readFileSync } from 'node:fs';
import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { parse } from 'yaml';

const candidateUrls = [
  new URL('../../../openapi.yaml', import.meta.url),
  new URL('../../openapi.yaml', import.meta.url),
];
const openApiUrl = candidateUrls.find((url) => existsSync(url));
const openApiSpec = openApiUrl
  ? parse(readFileSync(openApiUrl, 'utf8'))
  : { openapi: '3.0.3', info: { title: 'EC API', version: '1.0.0' }, paths: {} };

export const docsRouter = Router();

docsRouter.use(swaggerUi.serve);
docsRouter.get('/', swaggerUi.setup(openApiSpec, {
  customSiteTitle: 'EC API Documentation',
  swaggerOptions: {
    displayRequestDuration: true,
    tryItOutEnabled: true,
  },
}));
