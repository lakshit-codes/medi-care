"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Star,
  Quote,
  XCircle,
  Loader2,
  Calendar
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { toast } from "sonner";

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<any>(null);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await fetch("/api/testimonials");
      const data = await res.json();
      setTestimonials(data);
    } catch (error) {
      toast.error("Failed to fetch testimonials");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      await fetch(`/api/testimonials?id=${id}`, { method: "DELETE" });
      setTestimonials(testimonials.filter((t) => t.id !== id));
      toast.success("Testimonial deleted successfully");
    } catch (error) {
      toast.error("Failed to delete testimonial");
    }
  };

  const filteredTestimonials = testimonials.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.doctor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Patient Stories</h1>
          <p className="text-muted-foreground text-sm">Manage testimonials and patient reviews shown on the home page.</p>
        </div>
        <button
          onClick={() => {
            setEditingTestimonial(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Story
        </button>
      </div>

      <div className="flex items-center gap-4 bg-card border border-border p-4 rounded-2xl shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search name or doctor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-muted border-none text-sm focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          <div className="col-span-2 py-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
            <p className="text-sm text-muted-foreground mt-2">Loading testimonials...</p>
          </div>
        ) : filteredTestimonials.length === 0 ? (
          <div className="col-span-2 py-12 text-center border-2 border-dashed border-border rounded-3xl">
            <p className="text-muted-foreground">No stories found.</p>
          </div>
        ) : (
          filteredTestimonials.map((t) => (
            <motion.div
              key={t.id}
              layout
              className="bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group relative"
            >
              <div className="flex gap-4 items-start mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-muted">
                  <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{t.name}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                  ))}
                </div>
              </div>
              
              <div className="relative mb-6">
                <Quote className="absolute -top-2 -left-2 w-6 h-6 text-primary/10 -z-10" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.text}
                </p>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50 border border-border/50">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">Treated by</p>
                  <p className="text-xs font-bold truncate">{t.doctor} ({t.specialty})</p>
                </div>
              </div>

              <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => {
                    setEditingTestimonial(t);
                    setIsFormOpen(true);
                  }}
                  className="p-2 rounded-lg bg-background border border-border hover:bg-muted text-muted-foreground transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-2 rounded-lg bg-background border border-border hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-card border border-border rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-8 py-6 border-b border-border">
                <h2 className="text-xl font-bold">{editingTestimonial ? "Edit Story" : "Add Story"}</h2>
                <button onClick={() => setIsFormOpen(false)} className="p-2 rounded-xl hover:bg-muted transition-colors">
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <TestimonialForm 
                testimonial={editingTestimonial} 
                onClose={() => setIsFormOpen(false)} 
                onSuccess={() => {
                  fetchTestimonials();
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

function TestimonialForm({ testimonial, onClose, onSuccess }: any) {
  const [formData, setFormData] = useState(testimonial || {
    name: "",
    role: "",
    image: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    text: "",
    specialty: "",
    doctor: ""
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const method = testimonial ? "PUT" : "POST";
      const res = await fetch("/api/testimonials", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(`Story ${testimonial ? "updated" : "added"} successfully`);
        onSuccess();
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-4 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Patient Name</label>
          <input
            required
            className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Role/Title</label>
          <input
            required
            className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Testimonial Text</label>
        <textarea
          required
          rows={3}
          className="w-full p-4 rounded-xl bg-muted border-none text-sm resize-none"
          value={formData.text}
          onChange={(e) => setFormData({ ...formData, text: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Doctor Name</label>
          <input
            required
            className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
            value={formData.doctor}
            onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Specialty</label>
          <input
            required
            className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
            value={formData.specialty}
            onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
          />
        </div>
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
          {loading ? "Saving..." : "Save Story"}
        </button>
      </div>
    </form>
  );
}
