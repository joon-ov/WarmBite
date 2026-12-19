import { Storefront } from "@/components/storefront";

export const instant = false;

export default async function HomePage(props: PageProps<"/">) {
  const searchParams = await props.searchParams;
  const checkoutOpen = searchParams.checkout === "1" || searchParams.checkout === "open";

  return <Storefront key={checkoutOpen ? "open" : "closed"} initialCheckoutOpen={checkoutOpen} />;
}
