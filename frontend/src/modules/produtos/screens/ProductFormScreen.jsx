
import ProductForm from "../components/ProductForm.jsx";

export default function ProductFormScreen({
  mode,
  product,
  saving,
  error,
  onSubmit,
  onCancel,
}) {
  const isEdit = mode === "edit";

  const title = isEdit
    ? `Editar produto${product ? ` #${product.id}` : ""}`
    : "Cadastrar produto";

  const subtitle = isEdit
    ? "Atualize as informações do produto selecionado."
    : "Preencha os dados para cadastrar um novo produto.";

  return (
    <div className="screen">
      <section className="panel">
        <div className="panel-header screen-header">
          <div>
            <button
              className="btn btn-ghost btn-back"
              type="button"
              onClick={onCancel}
              disabled={saving}
            >
              ← Voltar para lista
            </button>

            <h3 className="panel-title" style={{ marginTop: 10 }}>
              {title}
            </h3>

            <p className="muted" style={{ margin: "4px 0 0" }}>
              {subtitle}
            </p>
          </div>

          <div className="screen-badge">
            {isEdit ? "Edição" : "Cadastro"}
          </div>
        </div>

        {error ? (
          <div className="alert alert-error" style={{ marginTop: 8 }}>
            {error}
          </div>
        ) : null}

        {isEdit && product ? (
          <div className="info-strip">
            <div><strong>ID:</strong> #{product.id}</div>
            <div><strong>SKU atual:</strong> {product.sku}</div>
            <div>
              <strong>Estoque atual:</strong> {product.quantidadeAtual}
            </div>
          </div>
        ) : null}

        <ProductForm
          mode={isEdit ? "edit" : "create"}
          initialProduct={product}
          onSubmit={onSubmit}
          onCancel={onCancel}
          loading={saving}
        />
      </section>
    </div>
  );
}
