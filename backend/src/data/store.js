const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "db.json");

function ensureDb() {
  if (!fs.existsSync(dbPath)) {
    const initialData = {
      products: [],
      logs: []
    };

    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  }
}

function readDb() {
  ensureDb();
  const data = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(data || '{"products":[],"logs":[]}');
}

function writeDb(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

function getProducts() {
  const db = readDb();
  return db.products || [];
}

function addProduct(product) {
  const db = readDb();

  const newProduct = {
    id: Date.now().toString(),
    sku: product.sku,
    title: product.title,
    description: product.description || "",
    price: Number(product.price),
    stock: Number(product.stock),
    imageUrl: product.imageUrl || "",
    category: product.category || "",
    shippingProfile: product.shippingProfile || "",
    condition: product.condition || "New",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.products.push(newProduct);
  writeDb(db);

  addLog("CREATE_PRODUCT", "SUCCESS", newProduct, {
    message: "Product created successfully.",
    mockEbayStatus: "CREATED"
  });

  return newProduct;
}

function updateProduct(id, updatedData) {
  const db = readDb();

  const index = db.products.findIndex((product) => String(product.id) === String(id));

  if (index === -1) {
    return null;
  }

  db.products[index] = {
    ...db.products[index],
    ...updatedData,
    price: updatedData.price !== undefined ? Number(updatedData.price) : db.products[index].price,
    stock: updatedData.stock !== undefined ? Number(updatedData.stock) : db.products[index].stock,
    updatedAt: new Date().toISOString()
  };

  writeDb(db);

  addLog("UPDATE_PRODUCT", "SUCCESS", {
    productId: id,
    updatedData
  }, {
    message: "Product updated successfully.",
    mockEbayStatus: "UPDATED"
  });

  return db.products[index];
}

function deleteProduct(id) {
  const db = readDb();

  const index = db.products.findIndex((product) => String(product.id) === String(id));

  if (index === -1) {
    return null;
  }

  const deletedProduct = db.products[index];

  db.products.splice(index, 1);
  writeDb(db);

  addLog("DELETE_PRODUCT", "SUCCESS", {
    productId: id,
    deletedProduct
  }, {
    message: "Product deleted successfully."
  });

  return deletedProduct;
}

function getLogs() {
  const db = readDb();
  return db.logs || [];
}

function addLog(action, status, requestData, responseData) {
  const db = readDb();

  const newLog = {
    id: Date.now().toString(),
    action,
    status,
    requestData,
    responseData,
    createdAt: new Date().toISOString()
  };

  db.logs.push(newLog);
  writeDb(db);

  return newLog;
}

module.exports = {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getLogs,
  addLog
};
