
export default function ProductsTable({
  products = [],
  onEdit,
  onDelete,
  loading,
  deletingId,
}) {
  if (loading) {
    return (
      <div className="loading-state">
        Carregando produtos...
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>Nenhum produto cadastrado.</p>
        <p className="muted">
          Utilize o botão "Novo produto" para começar.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Produto</th>
            <th>SKU</th>
            <th>Quantidade em estoque</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.nome}</td>
              <td>{product.sku}</td>
              <td>{product.quantidadeAtual}</td>

              <td>
                <div className="table-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(product)}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(product)}
                    disabled={deletingId === product.id}
                  >
                    {deletingId === product.id
                      ? "Excluindo..."
                      : "Excluir"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
