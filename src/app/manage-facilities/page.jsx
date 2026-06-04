"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
export default function ManageFacilitiesPage() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editLocation, setEditLocation] = useState("");

  // FETCH ALL FACILITIES
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/facilities`, {
          headers: {
            Authorization: `Bearer ${await authClient.token().then((res) => res.data.token)}`,
          },
        });
        const data = await res.json();
        setFacilities(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    try {
      setDeletingId(id);

      await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${await authClient.token().then((res) => res.data.token)}`,
        },      
      });

      setFacilities((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err);
    } finally {
      setDeletingId(null);
    }
  };

  // OPEN EDIT
  const openEdit = (item) => {
    setEditingId(item._id);
    setEditName(item.name);
    setEditLocation(item.location);
  };

  // SAVE EDIT
  const handleUpdate = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${editingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await authClient.token().then((res) => res.data.token)}`,
        },
        body: JSON.stringify({
          name: editName,
          location: editLocation,
        }),
      });

      setFacilities((prev) =>
        prev.map((item) =>
          item._id === editingId
            ? { ...item, name: editName, location: editLocation }
            : item
        )
      );

      setEditingId(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Facilities
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Add, edit or delete your facilities
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : facilities.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No facilities found 😢
        </div>
      ) : (
        <div className="grid gap-4">
          {facilities.map((item) => (
            <div
              key={item._id}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition flex justify-between items-center"
            >

              {/* LEFT */}
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h2>
                <p className="text-sm text-gray-500">
                  📍 {item.location}
                </p>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-2">

                {/* EDIT */}
                <button
                  onClick={() => openEdit(item)}
                  className="px-4 py-1.5 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                >
                  Edit
                </button>

                {/* DELETE */}
                <button
                  onClick={() => handleDelete(item._id)}
                  disabled={deletingId === item._id}
                  className="px-4 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg disabled:opacity-50"
                >
                  {deletingId === item._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= EDIT MODAL ================= */}
      {editingId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-[400px]">

            <h2 className="text-xl font-bold mb-4">Edit Facility</h2>

            <input
              className="w-full border p-2 rounded mb-3"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Name"
            />

            <input
              className="w-full border p-2 rounded mb-4"
              value={editLocation}
              onChange={(e) => setEditLocation(e.target.value)}
              placeholder="Location"
            />

            <div className="flex justify-end gap-2">

              <button
                onClick={() => setEditingId(null)}
                className="px-3 py-1 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-3 py-1 bg-green-500 text-white rounded"
              >
                Save
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}