const express = require("express");

const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct
} = require("../data/store");

const router = express.Router();

/**
 * Tüm ürünleri listeler.
 */
router.get("/", (req, res) => {
  const products = getProducts();

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

/**
 * Yeni ürün ekler.
 */
router.post("/", (req, res) => {
  const { sku, title, price, stock } = req.body;

  if (!sku || !title || price === undefined || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: "SKU, title, price and stock fields are required."
    });
  }

  const newProduct = addProduct(req.body);

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: newProduct
  });
});

/**
 * Ürün bilgilerini günceller.
 */
router.put("/:id", (req, res) => {
  const { id } = req.params;

  const updatedProduct = updateProduct(id, req.body);

  if (!updatedProduct) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: updatedProduct
  });
});

/**
 * Ürünü siler.
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const deletedProduct = deleteProduct(id);

  if (!deletedProduct) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  res.status(200).json({
    success: true,
    message: "Product deleted successfully.",
    data: deletedProduct
  });
});

module.exports = router;
