"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Check,
  Video,
  Calendar,
  FileText,
  Clock,
  Settings,
  XCircle,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const iconMap: { [key: string]: any } = {
  Video,
  Calendar,
  FileText,
  Clock,
  Settings
};

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      setServices(data);
    } catch (error) {
      toast.error("Failed to fetch services");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      await fetch(`/api/services?id=${id}`, { method: "DELETE" });
      setServices(services.filter((s) => s.id !== id));
      toast.success("Service deleted successfully");
    } catch (error) {
      toast.error("Failed to delete service");
    }
  };

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manage Services</h1>
          <p className="text-muted-foreground text-sm">Update the healthcare services offered on the website.</p>
        </div>
        <button
          onClick={() => {
            setEditingService(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </button>
      </div>

      <div className="flex items-center gap-4 bg-card border border-border p-4 rounded-2xl shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search services..."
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
            <p className="text-sm text-muted-foreground mt-2">Loading services...</p>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="col-span-2 py-12 text-center border-2 border-dashed border-border rounded-3xl">
            <p className="text-muted-foreground">No services found.</p>
          </div>
        ) : (
          filteredServices.map((service) => {
            const Icon = iconMap[service.icon] || Settings;
            return (
              <motion.div
                key={service.id}
                layout
                className="bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group relative"
              >
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary text-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold mb-2 truncate">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{service.description}</p>
                    <ul className="flex flex-wrap gap-2 mb-4">
                      {service.features.map((f: string, i: number) => (
                        <li key={i} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-muted text-[10px] font-medium text-muted-foreground">
                          <Check className="w-3 h-3 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => {
                      setEditingService(service);
                      setIsFormOpen(true);
                    }}
                    className="p-2 rounded-lg bg-background border border-border hover:bg-muted text-muted-foreground transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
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
              className="w-full max-w-xl bg-card border border-border rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-8 py-6 border-b border-border">
                <h2 className="text-xl font-bold">{editingService ? "Edit Service" : "Add Service"}</h2>
                <button onClick={() => setIsFormOpen(false)} className="p-2 rounded-xl hover:bg-muted transition-colors">
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <ServiceForm 
                service={editingService} 
                onClose={() => setIsFormOpen(false)} 
                onSuccess={() => {
                  fetchServices();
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

function ServiceForm({ service, onClose, onSuccess }: any) {
  const [formData, setFormData] = useState(service || {
    title: "",
    description: "",
    icon: "Settings",
    features: [""]
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const method = service ? "PUT" : "POST";
      const res = await fetch("/api/services", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(`Service ${service ? "updated" : "added"} successfully`);
        onSuccess();
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const addFeature = () => setFormData({ ...formData, features: [...formData.features, ""] });
  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_: any, i: number) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Service Title</label>
          <input
            required
            className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
          <label className="text-sm font-medium">Icon Name (Lucide)</label>
          <select
            className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
            value={formData.icon}
            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
          >
            <option value="Video">Video</option>
            <option value="Calendar">Calendar</option>
            <option value="FileText">FileText</option>
            <option value="Clock">Clock</option>
            <option value="Settings">Settings</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium flex justify-between items-center">
            Features
            <button type="button" onClick={addFeature} className="text-primary text-xs flex items-center gap-1 hover:underline">
              <Plus className="w-3 h-3" /> Add Feature
            </button>
          </label>
          <div className="space-y-2">
            {formData.features.map((feature: string, index: number) => (
              <div key={index} className="flex gap-2">
                <input
                  required
                  className="flex-1 h-10 px-4 rounded-lg bg-muted border-none text-sm"
                  value={feature}
                  onChange={(e) => {
                    const newFeatures = [...formData.features];
                    newFeatures[index] = e.target.value;
                    setFormData({ ...formData, features: newFeatures });
                  }}
                />
                {formData.features.length > 1 && (
                  <button type="button" onClick={() => removeFeature(index)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 sticky bottom-0 bg-card">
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
          {loading ? "Saving..." : "Save Service"}
        </button>
      </div>
    </form>
  );
}
