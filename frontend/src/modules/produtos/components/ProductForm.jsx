
import { useEffect, useState } from "react";

const emptyForm = {
  nome: "",
  sku: "",
  quantidadeAtual: "0",
};

export default function ProductForm({
  mode,
  initialProduct,
  onSubmit,
  onCancel,
  loading,
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (mode === "edit" && initialProduct) {
      setForm({
        nome: initialProduct.nome || "",
        sku: initialProduct.sku || "",
        quantidadeAtual: String(initialProduct.quantidadeAtual ?? 0),
      });
    } else {
      setForm(emptyForm);
    }
  }, [mode, initialProduct]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      nome: form.nome.trim(),
      sku: form.sku.trim(),
      quantidadeAtual: Number(form.quantidadeAtual),
    };

    onSubmit(payload);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Nome do produto</span>
          <input
            name="nome"
            value={form.nome}
            onChange={handleChange}
            required
            placeholder="Ex.: Mouse Logitech G203"
            disabled={loading}
          />
        </label>

        <label className="field">
          <span>SKU</span>
          <input
            name="sku"
            value={form.sku}
            onChange={handleChange}
            required
            placeholder="Ex.: MOU-LOG-G203"
            disabled={loading}
          />
        </label>

        <label className="field">
          <span>Quantidade atual</span>
          <input
            name="quantidadeAtual"
            type="number"
            value={form.quantidadeAtual}
            onChange={handleChange}
            required
            min="0"
            step="1"
            disabled={loading}
          />
        </label>
      </div>

      <div className="form-actions">
        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Salvando..."
            : mode === "create"
              ? "Cadastrar produto"
              : "Salvar alterações"}
        </button>

        <button
          className="btn btn-ghost"
          type="button"
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </button>
      </div>

      <p className="muted form-hint">
        Preencha o nome, SKU e quantidade atual do produto.
      </p>
    </form>
  );
}
