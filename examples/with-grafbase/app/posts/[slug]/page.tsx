import { graphql } from "../../../gql";
import { grafbase } from "../../../lib/grafbase";

const GetPostBySlugDocument = graphql( `
  query GetPostBySlug($slug: String!) {
    post(by: { slug: $slug }) {
      id
      title
      slug
    }
  }
`);

export default async function Page({ params }: { params: { slug: string } }) {
  const { post } = await grafbase.request(GetPostBySlugDocument, {
    slug: params.slug,
  });

  if (!post) {
    
    return <h1>404: Not Found</h1>;
  }

  return (
    <>
      <h1>{post.title}</h1>
      <pre>{JSON.stringify(post, null, 2)}</pre>
    </>
  );
}
