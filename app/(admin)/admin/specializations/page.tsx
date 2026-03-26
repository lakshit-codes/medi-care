"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Eye,
  Stethoscope,
  Pill,
  Scissors,
  XCircle,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const iconMap: { [key: string]: any } = {
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Eye,
  Stethoscope,
  Pill,
  Scissors
};

export default function SpecializationsPage() {
  const [specializations, setSpecializations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSpec, setEditingSpec] = useState<any>(null);

  useEffect(() => {
    fetchSpecializations();
  }, []);

  const fetchSpecializations = async () => {
    try {
      const res = await fetch("/api/specializations");
      const data = await res.json();
      setSpecializations(data);
    } catch (error) {
      toast.error("Failed to fetch specializations");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/specializations?id=${id}`, { method: "DELETE" });
      setSpecializations(specializations.filter((s) => s.id !== id));
      toast.success("Specialization deleted");
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const filteredSpecs = specializations.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Specializations</h1>
          <p className="text-muted-foreground text-sm">Manage medical departments and areas of expertise.</p>
        </div>
        <button
          onClick={() => {
            setEditingSpec(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Specialization
        </button>
      </div>

      <div className="flex items-center gap-4 bg-card border border-border p-4 rounded-2xl shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search specializations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-muted border-none text-sm focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
            <p className="text-sm text-muted-foreground mt-2">Loading...</p>
          </div>
        ) : filteredSpecs.length === 0 ? (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-border rounded-3xl">
            <p className="text-muted-foreground">No records found.</p>
          </div>
        ) : (
          filteredSpecs.map((spec) => {
            const Icon = iconMap[spec.icon] || Stethoscope;
            return (
              <motion.div
                key={spec.id}
                layout
                className="bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group relative"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg">{spec.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{spec.description}</p>
                
                <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => {
                      setEditingSpec(spec);
                      setIsFormOpen(true);
                    }}
                    className="p-2 rounded-lg bg-background border border-border hover:bg-muted text-muted-foreground transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(spec.id)}
                    className="p-2 rounded-lg bg-background border border-border hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-card border border-border rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-8 py-6 border-b border-border">
                <h2 className="text-xl font-bold">{editingSpec ? "Edit Specialization" : "Add New"}</h2>
                <button onClick={() => setIsFormOpen(false)} className="p-2 rounded-xl hover:bg-muted transition-colors">
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <SpecForm 
                spec={editingSpec} 
                onClose={() => setIsFormOpen(false)} 
                onSuccess={() => {
                  fetchSpecializations();
                  setIsFormOpen(false);
                }} 
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SpecForm({ spec, onClose, onSuccess }: any) {
  const [formData, setFormData] = useState(spec || {
    name: "",
    description: "",
    icon: "Stethoscope"
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const method = spec ? "PUT" : "POST";
      const res = await fetch("/api/specializations", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success("Success");
        onSuccess();
      }
    } catch (error) {
      toast.error("Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Name</label>
        <input
          required
          className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Description</label>
        <textarea
          required
          rows={3}
          className="w-full p-4 rounded-xl bg-muted border-none text-sm resize-none"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Icon</label>
        <select
          className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
          value={formData.icon}
          onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
        >
          {Object.keys(iconMap).map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="h-11 px-6 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors"
        >
          Cancel
        </button>
        <button
          disabled={loading}
          className="h-11 px-8 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}
