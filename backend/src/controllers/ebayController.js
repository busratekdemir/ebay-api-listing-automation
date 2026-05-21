const {
  createMockListing,
  updateMockListing
} = require("../services/ebayMockService");

const { addLog } = require("./logController");

/**
 * Yeni ürünü mock eBay listing servisine gönderir.
 */
function createEbayListing(req, res) {
  const product = req.body;

  if (!product.sku || !product.title || !product.price || !product.stock) {
    return res.status(400).json({
      success: false,
      message: "SKU, title, price and stock fields are required for eBay listing."
    });
  }

  const ebayResponse = createMockListing(product);

  addLog("EBAY_CREATE_LISTING", "SUCCESS", product, ebayResponse);

  res.status(201).json({
    success: true,
    message: "Product listing created on mock eBay service.",
    data: ebayResponse
  });
}

/**
 * Var olan ürünü mock eBay listing servisi üzerinde günceller.
 */
function updateEbayListing(req, res) {
  const { id } = req.params;
  const updatedData = req.body;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Product id is required."
    });
  }

  const ebayResponse = updateMockListing(id, updatedData);

  addLog(
    "EBAY_UPDATE_LISTING",
    "SUCCESS",
    {
      productId: id,
      updatedData
    },
    ebayResponse
  );

  res.status(200).json({
    success: true,
    message: "Product listing updated on mock eBay service.",
    data: ebayResponse
  });
}

module.exports = {
  createEbayListing,
  updateEbayListing
};