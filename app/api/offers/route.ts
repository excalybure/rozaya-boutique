import { localRequest } from "lib/offers/local";

export function POST(request: Request) {
  return localRequest(request, "submit");
}
