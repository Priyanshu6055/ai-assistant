import { useState } from "react";
import { addKnowledge } from "../api/knowledge.api";

export default function KnowledgeForm() {
  const [form, setForm] = useState({
    category: "",
    key: "",
    value: "",
    priority: 5,
    tags: "",
  });

  const submit = async () => {
    if (!form.category || !form.key || !form.value) {
      alert("Category, Key and Value are required");
      return;
    }

    const payload = {
      category: form.category,
      key: form.key,
      value: {
        text: form.value,
      },
      priority: Number(form.priority),
      tags: form.tags.split(",").map((t) => t.trim()),
    };

    await addKnowledge(payload);

    alert("Knowledge added successfully");

    setForm({
      category: "",
      key: "",
      value: "",
      priority: 5,
      tags: "",
    });
  };

  return (
    <div className="border p-4 rounded mt-6 bg-white">
      <h2 className="text-lg font-semibold mb-4">Add Knowledge</h2>

      {/* Category */}
      <input
        className="border p-2 w-full mb-3"
        placeholder="Category (e.g. eat, travel, tech)"
        value={form.category}
        onChange={(e) =>
          setForm({ ...form, category: e.target.value })
        }
      />

      {/* Key */}
      <input
        className="border p-2 w-full mb-3"
        placeholder="Key (e.g. eat_spicy)"
        value={form.key}
        onChange={(e) =>
          setForm({ ...form, key: e.target.value })
        }
      />

      {/* Value */}
      <textarea
        className="border p-2 w-full mb-3"
        rows="3"
        placeholder="Knowledge value (what AI should remember)"
        value={form.value}
        onChange={(e) =>
          setForm({ ...form, value: e.target.value })
        }
      />

      {/* Priority */}
      <input
        type="number"
        min="1"
        max="10"
        className="border p-2 w-full mb-3"
        placeholder="Priority (1–10)"
        value={form.priority}
        onChange={(e) =>
          setForm({ ...form, priority: e.target.value })
        }
      />

      {/* Tags */}
      <input
        className="border p-2 w-full mb-4"
        placeholder="Tags (comma separated: food, spicy)"
        value={form.tags}
        onChange={(e) =>
          setForm({ ...form, tags: e.target.value })
        }
      />

      <button
        onClick={submit}
        className="bg-green-600 text-white px-4 py-2 rounded w-full"
      >
        Save Knowledge
      </button>
    </div>
  );
}
