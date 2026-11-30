import { generateHash } from "../common/generateHash.js";

function normalizePriceBookName(name) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(?:\d+ )?(?:(?:bang )?gia )?/, "");
}

function getPriceByBookKeyword(priceBooks, ...keywords) {
  const exactMatch = priceBooks.find(({ name }) => keywords.includes(name));
  const match =
    exactMatch ??
    priceBooks.find(({ name }) =>
      keywords.some((keyword) => name.includes(keyword))
    );

  return match?.price ?? "";
}

export function formatProducts(products = []) {
  return products.map((item) => {
    const priceBooks = (item?.priceBooks ?? [])
      .filter((book) => book?.isActive && typeof book.priceBookName === "string")
      .map((book) => ({
        name: normalizePriceBookName(book.priceBookName),
        price: book.price,
      }));
    const inventories = item?.inventories?.[0] ?? {};

    const base = {
      id: item?.id ?? "",
      code: item?.code ?? "",
      name: item?.name ?? "",
      full_name: item?.fullName ?? "",
      category_name: item?.categoryName ?? "",
      base_price: item?.basePrice ?? "",

      inventories_cost: inventories?.cost ?? "",
      inventories_onHand: inventories?.onHand ?? "",
      // Giá Cost dành cho sale đã điều chỉnh; giá vốn gốc là inventories_cost.
      cost_price: getPriceByBookKeyword(priceBooks, "cost"),
      facebook_price: getPriceByBookKeyword(priceBooks, "fb", "facebook"),
      distribution_price: getPriceByBookKeyword(priceBooks, "phan phoi"),
      dealer_price: getPriceByBookKeyword(priceBooks, "dai ly"),
      ctv_price: getPriceByBookKeyword(priceBooks, "ctv", "cong tac vien"),

      is_active: item?.isActive == true ? "Đang bán" : "Ngừng bán",
      has_variants: item?.hasVariants == true ? "Có" : "Không",
    };

    return {
      ...base,
      hash: generateHash(base),
    };
  });
}
