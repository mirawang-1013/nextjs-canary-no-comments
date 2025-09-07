import Mux from "@mux/mux-node";
import { redirect } from "next/navigation";
import { Status } from "./types";
import AssetStatusPoll from "./AssetStatusPoll";


const mux = new Mux();

const checkAssetStatus = async (assetId: string): Promise<Status> => {
  const asset = await mux.video.assets.retrieve(assetId);

  
  
  
  if (asset.status === "ready") {
    const playbackIds = asset.playback_ids;
    if (Array.isArray(playbackIds)) {
      const playbackId = playbackIds.find((id) => id.policy === "public");
      if (playbackId) {
        redirect(`/v/${playbackId.id}`);
      }
    }
  }

  return {
    status: asset.status,
    errors: asset.errors,
  };
};




export const dynamic = "force-dynamic";

export default async function Page(props: {
  params: Promise<{ assetId: string }>;
}) {
  const params = await props.params;

  const { assetId } = params;

  const initialStatus = await checkAssetStatus(assetId);
  return (
    <AssetStatusPoll
      initialStatus={initialStatus}
      checkAssetStatus={async () => {
        "use server";
        return await checkAssetStatus(assetId);
      }}
    />
  );
}
