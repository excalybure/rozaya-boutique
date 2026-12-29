import { OfferButton } from "components/product/offer";
import { offerOrigin } from "lib/offers/config";
import { localCatalog, fixtureId } from "lib/offers/catalog";
import { notFound } from "next/navigation";
import { connection } from "next/server";

export const metadata = { robots: { index: false, follow: false } };

export default async function Demo() {
  await connection();
  if (
    !offerOrigin() ||
    process.env.OFFERS_TEST_SHOP ||
    process.env.OFFERS_TEST_STOREFRONT_TOKEN
  )
    notFound();
  const item = await localCatalog(".offers-local")(fixtureId).catch(() => null);
  if (!item?.available || item.currency !== "USD") notFound();
  const price = (item.price / 100).toFixed(2);
  return (
    <div className="mx-auto my-10 max-w-lg space-y-4 px-5">
      <p>Local simulation · Sample data only</p>
      <h1 className="text-4xl">{item.title}</h1>
      <p>${price} USD</p>
      <OfferButton
        id={item.id}
        price={price}
        title={item.title}
        site={process.env.OFFERS_TURNSTILE_SITE_KEY}
      />
    </div>
  );
}
