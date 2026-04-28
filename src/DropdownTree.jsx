import { useEffect, useState } from "react";
import { api } from "./api";

export default function DropdownTree({ onChange }) {
  const [tree, setTree] = useState([]);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getClassTree()
      .then(res => {
        if (!res || !res.success || !Array.isArray(res.data)) {
          setError("Gagal memuat data class");
          setLoading(false);
          return;
        }

        const data = res.data;
        setTree(data);

        const root = data.filter(i => i.parent === "ROOT");

        if (root.length > 0) {
          setLevels([root]);
        } else {
          setError("Root class tidak ditemukan");
        }

        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Terjadi kesalahan");
        setLoading(false);
      });
  }, []);

  const handleSelect = (levelIndex, selectedId) => {
    if (!selectedId) return;

    const newLevels = levels.slice(0, levelIndex + 1);
    const children = tree.filter(i => i.parent === selectedId);

    if (children.length > 0) {
      newLevels.push(children);
    }

    setLevels(newLevels);

    if (onChange) onChange(selectedId);
  };

  if (loading) {
    return <p className="text-sm text-gray-500">Loading...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-2">
      {levels.map((options, index) => (
        <select
          key={index}
          className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-200"
          onChange={(e) => handleSelect(index, e.target.value)}
        >
          <option value="">Pilih...</option>

          {options.map(opt => (
            <option key={opt.id} value={opt.id}>
              {opt.id} - {opt.label}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
}