import { describe, expect, it } from "vitest";
import { tools } from "@/data/tools";

describe("Sold-Out Fixing Software packages", () => {
  const tool = tools.find((item) => item.slug === "sold-out-fixing-software");

  it("sets the Basic package range to 10–100 products", () => {
    const basic = tool?.packages?.find((pkg) => pkg.id === "basic");

    expect(basic?.bestFor).toContain("10–100 products");
    expect(basic?.features).toContain("Resource upgrade for 10–100 products");
  });
});