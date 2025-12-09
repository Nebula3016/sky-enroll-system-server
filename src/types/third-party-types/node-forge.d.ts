import type { IKeyPairResult, md, pki, util } from "node-forge";

declare module "node-forge" {
  interface IKeyPairResult {
    keypair: pki.rsa.KeyPair;
    privateKey: string;
    publicKey: string;
  }
}

export { IKeyPairResult, md, pki, util };
