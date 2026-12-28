import { merchantFeedResponse } from "lib/merchant/response";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(): Promise<Response> {
  return merchantFeedResponse("google");
}
