import type { FastifyInstance } from 'fastify';

const CERT_ID_RE = /^[a-f0-9]{64}$/;

export function registerCertificatesRoute(app: FastifyInstance): void {
  app.get<{ Params: { certId: string } }>(
    '/v1/certificates/:certId',
    async (request, reply) => {
      const { certId } = request.params;

      if (!CERT_ID_RE.test(certId)) {
        return reply.status(400).send({ error: 'INVALID_INPUT', message: 'certId must be a 64-char hex string' });
      }

      const certificate = await app.sdk.getCertificate(certId);

      if (!certificate) {
        return reply.status(404).send({ error: 'NOT_FOUND', message: 'Certificate not found' });
      }

      return reply.status(200).send({ certificate });
    },
  );
}
