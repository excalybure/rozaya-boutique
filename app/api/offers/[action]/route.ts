import { localRequest } from "lib/offers/local";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params;
  if (action !== "redeem" && action !== "view" && action !== "raise")
    return new Response(null, { status: 404 });
  return localRequest(request, action);
}
