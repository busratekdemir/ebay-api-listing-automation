const API_BASE_URL = "http://localhost:5050";

const productForm = document.getElementById("productForm");
const productTable = document.getElementById("productTable");
const logsBox = document.getElementById("logsBox");
const backendStatus = document.getElementById("backendStatus");
const productCount = document.getElementById("productCount");
const logCount = document.getElementById("logCount");

async function parseJsonResponse(response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const message = await response.text();
  return {
    success: false,
    message: message || "Sunucudan beklenmeyen bir cevap alındı."
  };
}

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const product = {
    sku: document.getElementById("sku").value,
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    price: Number(document.getElementById("price").value),
    stock: Number(document.getElementById("stock").value),
    imageUrl: document.getElementById("imageUrl").value,
    category: document.getElementById("category").value,
    shippingProfile: document.getElementById("shippingProfile").value,
    condition: document.getElementById("condition").value || "New"
  };

  try {
    const response = await fetch(`${API_BASE_URL}/api/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    const result = await parseJsonResponse(response);

    if (response.ok && result.success) {
      alert("Ürün başarıyla eklendi.");
      productForm.reset();
      await loadProducts();
      await loadLogs();
    } else {
      alert(result.message || "Ürün eklenirken hata oluştu.");
    }
  } catch (error) {
    alert("Backend bağlantısı kurulamadı. Backend çalışıyor mu kontrol et.");
    console.error(error);
  }
});

async function checkBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const result = await response.json();

    if (result.status === "OK") {
      backendStatus.textContent = "Çalışıyor";
    } else {
      backendStatus.textContent = "Bilinmiyor";
    }
  } catch (error) {
    backendStatus.textContent = "Bağlantı yok";
  }
}

async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/products`);
    const result = await response.json();

    productTable.innerHTML = "";
    productCount.textContent = result.count || 0;

    result.data.forEach((product) => {
      const row = document.createElement("tr");
      row.dataset.productId = product.id;

      const idCell = document.createElement("td");
      idCell.textContent = product.id;

      row.appendChild(idCell);
      row.appendChild(createEditableCell("sku", product.sku, "text"));
      row.appendChild(createEditableCell("title", product.title, "text"));
      row.appendChild(createEditableCell("description", product.description, "text"));
      row.appendChild(createEditableCell("price", product.price, "number", "0.01"));
      row.appendChild(createEditableCell("stock", product.stock, "number", "1"));

      const actionCell = document.createElement("td");
      actionCell.className = "action-cell";

      const updateButton = document.createElement("button");
      updateButton.type = "button";
      updateButton.textContent = "Güncelle";
      updateButton.addEventListener("click", () => updateProduct(product.id));

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "Sil";
      deleteButton.className = "danger";
      deleteButton.addEventListener("click", () => deleteProduct(product.id));

      actionCell.appendChild(updateButton);
      actionCell.appendChild(deleteButton);
      row.appendChild(actionCell);

      productTable.appendChild(row);
    });
  } catch (error) {
    console.error("Ürünler yüklenemedi:", error);
  }
}

function createEditableCell(fieldName, value, type, step) {
  const cell = document.createElement("td");
  const input = document.createElement("input");

  input.type = type;
  input.dataset.field = fieldName;
  input.value = value ?? "";

  if (step) {
    input.step = step;
  }

  if (fieldName === "price") {
    input.min = "0";
  }

  if (fieldName === "stock") {
    input.min = "0";
  }

  cell.appendChild(input);
  return cell;
}

async function updateProduct(id) {
  const row = productTable.querySelector(`tr[data-product-id="${id}"]`);

  if (!row) {
    alert("Güncellenecek ürün satırı bulunamadı.");
    return;
  }

  const updatedProduct = {};
  row.querySelectorAll("[data-field]").forEach((input) => {
    updatedProduct[input.dataset.field] = input.value.trim();
  });

  updatedProduct.price = Number(updatedProduct.price);
  updatedProduct.stock = Number(updatedProduct.stock);

  if (!updatedProduct.sku || !updatedProduct.title || !updatedProduct.description) {
    alert("SKU, ürün adı ve açıklama boş bırakılamaz.");
    return;
  }

  if (Number.isNaN(updatedProduct.price) || Number.isNaN(updatedProduct.stock)) {
    alert("Fiyat ve stok sayısal değer olmalıdır.");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedProduct)
    });

    const result = await parseJsonResponse(response);

    if (response.ok && result.success) {
      alert("Ürün güncellendi.");
      await loadProducts();
      await loadLogs();
    } else {
      alert(result.message || "Güncelleme sırasında hata oluştu.");
    }
  } catch (error) {
    alert("Güncelleme sırasında backend bağlantı hatası oluştu.");
    console.error(error);
  }
}

async function deleteProduct(id) {
  const confirmed = confirm(`${id} ID'li ürünü silmek istiyor musun?`);

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
      method: "DELETE"
    });

    const result = await parseJsonResponse(response);

    if (response.ok && result.success) {
      alert("Ürün silindi.");
      await loadProducts();
      await loadLogs();
    } else {
      alert(result.message || "Silme sırasında hata oluştu.");
    }
  } catch (error) {
    alert("Silme sırasında backend bağlantı hatası oluştu.");
    console.error(error);
  }
}

async function loadLogs() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/logs`);
    const result = await response.json();

    logCount.textContent = result.count || 0;
    logsBox.textContent = JSON.stringify(result, null, 2);
  } catch (error) {
    logsBox.textContent = "Loglar yüklenemedi. Backend çalışıyor mu kontrol et.";
    console.error(error);
  }
}

checkBackend();
loadProducts();
loadLogs();
