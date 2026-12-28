
import { useMemo, useState } from "react";
import ProductsTable from "../components/ProductsTable.jsx";

export default function ProductsListScreen({
  products,
  loading,
  deletingId,
  onCreate,
  onEdit,
  onDelete,
  onRefresh,
  error,
  success,
  onClearMessages,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return products;

    return products.filter((product) => {
      const nome = (product.nome || "").toLowerCase();
      const sku = (product.sku || "").toLowerCase();

      return nome.includes(term) || sku.includes(term);
    });
  }, [products, searchTerm]);

  const hasSearch = searchTerm.trim().length > 0;

  return (
    <div className="screen">
      <section className="panel toolbar-panel">
        <div className="toolbar-header">
          <div>
            <h3 className="panel-title">Gestão de produtos</h3>
            <p className="muted" style={{ margin: "4px 0 0" }}>
              Cadastre produtos, atualize informações e consulte o estoque.
            </p>
          </div>

          <div className="toolbar-actions">
            <button className="btn btn-primary" type="button" onClick={onCreate}>
              + Novo produto
            </button>

            <button
              className="btn btn-secondary"
              type="button"
              onClick={onRefresh}
              disabled={loading}
            >
              {loading ? "Atualizando..." : "Atualizar lista"}
            </button>

            <button
              className="btn btn-ghost"
              type="button"
              onClick={onClearMessages}
              disabled={!error && !success}
            >
              Limpar mensagens
            </button>
          </div>
        </div>
      </section>

      {error ? <div className="alert alert-error">{error}</div> : null}
      {success ? <div className="alert alert-success">{success}</div> : null}

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">Lista de produtos</h3>

            <p className="muted" style={{ margin: "4px 0 0" }}>
              {hasSearch
                ? `${filteredProducts.length} de ${products.length} produto(s) encontrado(s).`
                : `${products.length} produto(s) cadastrado(s).`}
            </p>
          </div>

          <button className="btn btn-primary" type="button" onClick={onCreate}>
            Ir para cadastro
          </button>
        </div>

        <div className="search-bar">
          <label className="search-field">
            <span className="search-label">Pesquisar por nome ou SKU</span>

            <input
              type="text"
              className="search-input"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Digite o nome ou SKU do produto..."
              disabled={loading}
            />
          </label>

          {hasSearch ? (
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => setSearchTerm("")}
            >
              Limpar busca
            </button>
          ) : null}
        </div>

        {!loading && products.length > 0 && filteredProducts.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum produto encontrado para "{searchTerm.trim()}".</p>
            <p className="muted">Tente outro nome ou SKU.</p>
          </div>
        ) : (
          <ProductsTable
            products={filteredProducts}
            onEdit={onEdit}
            onDelete={onDelete}
            loading={loading}
            deletingId={deletingId}
          />
        )}
      </section>
    </div>
  );
}
