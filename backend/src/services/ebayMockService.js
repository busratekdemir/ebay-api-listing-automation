/**
 * Mock eBay servis katmanı.
 * Gerçek eBay API entegrasyonuna geçildiğinde bu dosya,
 * eBay Inventory / Trading API çağrılarını yönetecek şekilde genişletilebilir.
 */

function createMockListing(product) {
  return {
    ebayStatus: "CREATED",
    ebayListingId: `MOCK-EBAY-${Date.now()}`,
    message: "Product listing was created successfully on mock eBay service.",
    product,
    createdAt: new Date().toISOString()
  };
}

function updateMockListing(productId, updatedData) {
  return {
    ebayStatus: "UPDATED",
    ebayListingId: `MOCK-EBAY-${productId}`,
    message: "Product listing was updated successfully on mock eBay service.",
    updatedData,
    updatedAt: new Date().toISOString()
  };
}

function deleteMockListing(productId) {
  return {
    ebayStatus: "DELETED",
    ebayListingId: `MOCK-EBAY-${productId}`,
    message: "Product listing was deleted successfully on mock eBay service.",
    deletedAt: new Date().toISOString()
  };
}

module.exports = {
  createMockListing,
  updateMockListing,
  deleteMockListing
};
