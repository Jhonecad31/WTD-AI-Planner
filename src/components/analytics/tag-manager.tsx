import { GoogleTagManager } from "@next/third-parties/google";

const GTM_ID = "GTM-53MTXR3";

export function TagManager() {
  if (
    process.env.NODE_ENV !== "production" ||
    process.env.VERCEL_ENV === "preview"
  ) {
    return null;
  }

  return <GoogleTagManager gtmId={GTM_ID} />;
}
