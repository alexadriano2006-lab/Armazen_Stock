
import { useEffect, useState } from "react";
import { productsService } from "./services/productsService.js";
import ProductsListScreen from "./screens/ProductsListScreen.jsx";
import ProductFormScreen from "./screens/ProductFormScreen.jsx";

export default function ProductsPage() {
  const [view, setView] = useState("list");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  async function loadProducts({ showLoading = true } = {}) {
    if (showLoading) setLoading(true);

    setError("");

    try {
      const data = await productsService.list();
      const list = Array.isArray(data) ? data : [];

      setProducts(list);
      return list;
    } catch (err) {
      setError(err.message || "Erro ao carregar produtos.");
      return null;
    } finally {
      if (showLoading) setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function goToList() {
    setView("list");
    setSelectedProduct(null);
  }

  function openCreate() {
    setError("");
    setSuccess("");
    setSelectedProduct(null);
    setView("create");
  }

  function openEdit(product) {
    setError("");
    setSuccess("");
    setSelectedProduct(product);
    setView("edit");
  }

  async function handleCreate(data) {
    setSaving(true);
    setError("");

    try {
      await productsService.create(data);
      setSuccess("Produto cadastrado com sucesso!");
      await loadProducts({ showLoading: false });
      goToList();
    } catch (err) {
      setError(err.message || "Erro ao cadastrar produto.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(data) {
    if (!selectedProduct) return;

    setSaving(true);
    setError("");

    try {
      await productsService.update(selectedProduct.id, data);
      setSuccess("Produto atualizado com sucesso!");
      await loadProducts({ showLoading: false });
      goToList();
    } catch (err) {
      setError(err.message || "Erro ao atualizar produto.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Deseja realmente excluir o produto "${product.nome}"?`
    );

    if (!confirmed) return;

    setDeletingId(product.id);
    setError("");
    setSuccess("");

    try {
      await productsService.remove(product.id);
      setSuccess("Produto excluído com sucesso!");
      await loadProducts({ showLoading: false });
    } catch (err) {
      setError(err.message || "Erro ao excluir produto.");
    } finally {
      setDeletingId(null);
    }
  }

  function clearMessages() {
    setError("");
    setSuccess("");
  }

  if (view === "create" || view === "edit") {
    return (
      <ProductFormScreen
        mode={view}
        product={selectedProduct}
        saving={saving}
        error={error}
        onSubmit={view === "create" ? handleCreate : handleUpdate}
        onCancel={goToList}
      />
    );
  }

  return (
    <ProductsListScreen
      products={products}
      loading={loading}
      deletingId={deletingId}
      onCreate={openCreate}
      onEdit={openEdit}
      onDelete={handleDelete}
      onRefresh={() => loadProducts()}
      error={error}
      success={success}
      onClearMessages={clearMessages}
    />
  );
}
