import { getSubscriberServiceConfig } from "lib/subscribers/config";
import { COLLECTOR_OFFER } from "lib/subscribers/offer";
import { handleSubscribeRequest } from "lib/subscribers/service";

export async function POST(request: Request): Promise<Response> {
  return handleSubscribeRequest(request, getSubscriberServiceConfig(), {
    successMessage: COLLECTOR_OFFER.successMessage,
  });
}
