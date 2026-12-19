import { describe, expect, it } from "vitest";
import { tools } from "@/data/tools";

describe("Sold-Out Fixing Software packages", () => {
  const tool = tools.find((item) => item.slug === "sold-out-fixing-software");

  it("sets the Basic package range to 10–100 products", () => {
    const basic = tool?.packages?.find((pkg) => pkg.id === "basic");

    expect(basic?.bestFor).toContain("10–100 products");
    expect(basic?.features).toContain("Resource upgrade for 10–100 products");
  });

  it("uses the matching checkout link for each package price", () => {
    expect(
      tool?.packages?.map(({ id, price, paymentUrl }) => ({ id, price, paymentUrl })),
    ).toEqual([
      {
        id: "basic",
        price: "$200",
        paymentUrl: "https://checkout.bachs.io/pay/pl_f88f8d497ad9",
      },
      {
        id: "professional",
        price: "$350",
        paymentUrl: "https://checkout.bachs.io/pay/pl_b30b744ada19",
      },
      {
        id: "premium",
        price: "$550",
        paymentUrl: "https://checkout.bachs.io/pay/pl_953a8af1fd1f",
      },
    ]);
  });
});