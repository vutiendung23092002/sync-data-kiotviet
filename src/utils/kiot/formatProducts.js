import { generateHash } from "../common/generateHash.js";

function getPriceByBookName(priceBooks = [], name) {
  return (
    priceBooks.find((p) => p.priceBookName === name && p.isActive)?.price ?? ""
  );
}

export function formatProducts(products = []) {
  return products.map((item) => {
    const priceBooks = item?.priceBooks ?? [];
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
      cost_price: getPriceByBookName(priceBooks, "1 Giá Cost"),
      facebook_price: getPriceByBookName(priceBooks, "2 Giá FB"),
      distribution_price: getPriceByBookName(priceBooks, "3 Phân Phối"),
      dealer_price: getPriceByBookName(priceBooks, "4 Đại Lý"),
      ctv_price: getPriceByBookName(priceBooks, "5 Bảng giá CTV"),

      is_active: item?.isActive == true ? "Đang bán" : "Ngừng bán",
      has_variants: item?.hasVariants == true ? "Có" : "Không",
    };

    return {
      ...base,
      hash: generateHash(base),
    };
  });
}
