import Mux from "@mux/mux-node";
import MuxUploader from "./MuxUploader";
import { redirect } from "next/navigation";


const mux = new Mux();

const createUpload = async () => {
  const upload = await mux.video.uploads.create({
    new_asset_settings: {
      playback_policy: ["public"],
      encoding_tier: "baseline",
    },
    
    cors_origin: "*",
  });

  return upload;
};

const waitForThreeSeconds = () =>
  new Promise((resolve) => setTimeout(resolve, 3000));

const redirectToAsset = async (uploadId: string) => {
  let attempts = 0;
  while (attempts <= 10) {
    const upload = await mux.video.uploads.retrieve(uploadId);
    if (upload.asset_id) {
      redirect(`/asset/${upload.asset_id}`);
    } else {
      
      
      
      
      
      
      await waitForThreeSeconds();
      attempts++;
    }
  }
  throw new Error("No asset_id found for upload");
};



export const dynamic = "force-dynamic";

export default async function Page() {
  const upload = await createUpload();

  return (
    <MuxUploader
      onSuccess={async () => {
        "use server";
        await redirectToAsset(upload.id);
      }}
      endpoint={upload.url}
    />
  );
}
