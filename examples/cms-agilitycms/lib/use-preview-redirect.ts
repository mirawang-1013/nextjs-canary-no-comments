import { useEffect } from "react";
import { useRouter } from "next/router";

export default function usePreviewRedirect() {
  const router = useRouter();
  const { agilitypreviewkey, contentid } = router.query;

  useEffect(() => {
    
    if (!agilitypreviewkey) return;

    
    let redirectLink = `/api/preview?slug=${window.location.pathname}&agilitypreviewkey=${agilitypreviewkey}`;

    
    if (contentid) redirectLink = `${redirectLink}&contentid=${contentid}`;

    window.location.href = redirectLink;
  }, [agilitypreviewkey, contentid]);
}
