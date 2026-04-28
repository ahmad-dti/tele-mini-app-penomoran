import { useState } from "react";
import DropdownTree from "./DropdownTree";
import { api } from "./api";

export default function Form() {
  const [form, setForm] = useState({
    div: "BD",
    class_code: "",
    document_name: "",
    project_id: ""
  });

  const [loading, setLoading] = useState(false);

  const telegramUser = window.Telegram?.WebApp?.initDataUnsafe?.user;

  const requesterName =
    telegramUser?.username ||
    telegramUser?.first_name ||
    "Unknown";

  const isValid =
    form.class_code &&
    form.document_name &&
    form.document_name.length >= 3;

  const handleSubmit = async () => {
    if (!isValid) return;

    setLoading(true);

    try {
      const res = await api.createRequest({
        ...form,
        requester: requesterName
      });

      if (!res.success) {
        alert(res.error);
      } else {
        alert(`Nomor:\n${res.data.document_number}`);

        setForm({
          div: "BD",
          class_code: "",
          document_name: "",
          project_id: ""
        });
      }
    } catch (err) {
      console.error(err);
      alert("Error submit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">

      {/* CLASS */}
      <div>
        <label className="text-sm text-gray-600">
          Class / Subclass
        </label>

        <DropdownTree
          onChange={(value) =>
            setForm({ ...form, class_code: value })
          }
        />

        {form.class_code && (
          <p className="text-xs text-gray-500 mt-1">
            Selected: {form.class_code}
          </p>
        )}
      </div>

      {/* DOCUMENT */}
      <div>
        <label className="text-sm text-gray-600">
          Nama Dokumen
        </label>
        <input
          className="w-full border rounded-lg p-2 mt-1 focus:ring focus:ring-blue-200"
          placeholder="Penawaran Project A"
          value={form.document_name}
          onChange={(e) =>
            setForm({ ...form, document_name: e.target.value })
          }
        />
      </div>

      {/* PROJECT */}
      <div>
        <label className="text-sm text-gray-600">
          Project ID
        </label>
        <input
          className="w-full border rounded-lg p-2 mt-1 focus:ring focus:ring-blue-200"
          placeholder="PRJ-001"
          value={form.project_id}
          onChange={(e) =>
            setForm({ ...form, project_id: e.target.value })
          }
        />
      </div>

      {/* REQUESTER */}
      <p className="text-sm text-gray-500">
        Requester: <b>{requesterName}</b>
      </p>

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        disabled={!isValid || loading}
        className={`w-full py-2 rounded-lg text-white font-medium transition
          ${isValid
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"}
        `}
      >
        {loading ? "Processing..." : "Submit"}
      </button>
    </div>
  );
}