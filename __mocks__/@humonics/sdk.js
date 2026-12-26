// Manual Jest mock for @humonics/sdk
// Prevents Jest from loading the ESM dist

class HumonicsError extends Error {
  constructor(code, message, cause) {
    super(message);
    this.name = 'HumonicsError';
    this.code = code;
    this.cause = cause;
  }
}

class HumonicsClient {
  constructor() {
    this.verify = jest.fn();
    this.getCertificate = jest.fn();
    this.batchVerify = jest.fn();
    this.issue = jest.fn();
    this.revoke = jest.fn();
  }
}

function verifyC2PAManifestBinding(manifest, expectedContentHash, expectedDid) {
  if (!manifest || manifest.contentHash !== expectedContentHash) return false;
  if (expectedDid && manifest.creatorDid !== expectedDid) return false;
  return Array.isArray(manifest.assertions) && manifest.assertions.length > 0;
}

module.exports = { HumonicsClient, HumonicsError, verifyC2PAManifestBinding };
