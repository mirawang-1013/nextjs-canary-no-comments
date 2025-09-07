import { getClient } from "@/lib/ApolloClient";
import { TypedDocumentNode, gql } from "@apollo/client";

export const getLatestMissionName: TypedDocumentNode<{
  launchLatest: {
    mission_name: string;
  };
}> = gql`
  query {
    launchLatest {
      mission_name
    }
  }
`;


export async function LatestMissionName() {
  const { data } = await getClient().query({
    query: getLatestMissionName,
  });

  return <div>{data.launchLatest.mission_name}</div>;
}
