"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, Layout, Image as ImageIcon, Type, Phone } from "lucide-react";
import { toast } from "sonner";

export default function LandingPageSettings() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("/api/landing-page");
      const json = await res.json();
      setData(json);
    } catch (error) {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch("/api/landing-page", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      toast.success("Settings saved successfully");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" /></div>;

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Landing Page Settings</h1>
          <p className="text-muted-foreground text-sm">Manage the main content of your website.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
          Save Changes
        </button>
      </div>

      <div className="grid gap-8">
        {/* Hero Section */}
        <div className="bg-card border border-border rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <Layout className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">Hero Section</h2>
          </div>
          
          <div className="grid gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><Type className="w-4 h-4" /> Badge Text</label>
              <input
                className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm font-medium"
                value={data.hero.badge}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, badge: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><Type className="w-4 h-4" /> Headline</label>
              <input
                className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm font-bold"
                value={data.hero.headline}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, headline: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><Type className="w-4 h-4" /> Subheadline</label>
              <textarea
                rows={3}
                className="w-full p-4 rounded-xl bg-muted border-none text-sm resize-none"
                value={data.hero.subheadline}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, subheadline: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><ImageIcon className="w-4 h-4" /> Hero Image URL</label>
              <input
                className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
                value={data.hero.image}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, image: e.target.value } })}
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-card border border-border rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <Layout className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">CTA Section</h2>
          </div>
          
          <div className="grid gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><Type className="w-4 h-4" /> Headline</label>
              <input
                className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm font-bold"
                value={data.cta.headline}
                onChange={(e) => setData({ ...data, cta: { ...data.cta, headline: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><Type className="w-4 h-4" /> Subheadline</label>
              <textarea
                rows={2}
                className="w-full p-4 rounded-xl bg-muted border-none text-sm resize-none"
                value={data.cta.subheadline}
                onChange={(e) => setData({ ...data, cta: { ...data.cta, subheadline: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2"><Phone className="w-4 h-4" /> Phone Number</label>
              <input
                className="w-full h-11 px-4 rounded-xl bg-muted border-none text-sm"
                value={data.cta.phone}
                onChange={(e) => setData({ ...data, cta: { ...data.cta, phone: e.target.value } })}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
