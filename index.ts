import { KmsSigner } from "aws-kms-signer";

async function main() {
  const keyId = "kms key id";
  const signer = new KmsSigner(keyId,{
    region:"ap-east-1",
      credentials: {  
        accessKeyId: "You's kms_accessKeys's key id",  
        secretAccessKey: "You's kms_accessKeys's secret" 
  }
  });

  console.log((await signer.getAddress()).toString());
}

main().catch((e) => console.error(e));
