import { KmsSigner } from "aws-kms-signer";

async function main() {
  const keyId = "mrk-a9ea1d902ead4cb4bded4002865719b4";
  const signer = new KmsSigner(keyId,{
    region:"ap-east-1",
      credentials: {  
        accessKeyId: "AKIARWPFIROSPX5K26WR",  
        secretAccessKey: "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" 
  }
  });

  console.log((await signer.getAddress()).toString());
}

main().catch((e) => console.error(e));
