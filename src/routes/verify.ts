import type { FastifyInstance } from 'fastify';
import { verifyC2PAManifestBinding, type C2PAManifest } from '@humonics/sdk';

const CONTENT_HASH_RE = /^[a-f0-9]{64}$/;

export function registerVerifyRoute(app: FastifyInstance): void {
  app.get<{ Params: { contentHash: string } }>(
    '/v1/verify/:contentHash',
    async (request, reply) => {
      const { contentHash } = request.params;

      if (!CONTENT_HASH_RE.test(contentHash)) {
        return reply.status(400).send({ error: 'INVALID_INPUT', message: 'contentHash must be a 64-char hex string' });
      }

      const result = await app.sdk.verify(contentHash);

      return reply.status(200).send(result);
    },
  );

  app.post<{ Body: { contentHash?: string; manifest?: C2PAManifest } }>(
    '/v1/verify/c2pa',
    async (request, reply) => {
      const { contentHash, manifest } = request.body ?? {};
      if (!contentHash || !CONTENT_HASH_RE.test(contentHash) || !manifest) {
        return reply.status(400).send({
          error: 'INVALID_INPUT',
          message: 'contentHash (64-char hex) and manifest are required',
        });
      }

      const result = await app.sdk.verify(contentHash);
      const manifestBound = verifyC2PAManifestBinding(
        manifest,
        contentHash,
        result.certificate?.did,
      );

      return reply.status(200).send({
        ...result,
        c2paValid: result.certified && manifestBound,
      });
    },
  );
}
