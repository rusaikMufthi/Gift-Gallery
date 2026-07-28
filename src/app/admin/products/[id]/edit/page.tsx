"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Edit, Save, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminProductById, saveAdminProductEdit } from "@/services/catalog.service";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [matchedProduct, setMatchedProduct] = React.useState<any>(null);

  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [originalPrice, setOriginalPrice] = React.useState("");
  const [merchant, setMerchant] = React.useState("amazon");
  const [imageUrl, setImageUrl] = React.useState("");
  const [affiliateUrl, setAffiliateUrl] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [featured, setFeatured] = React.useState(false);
  const [bestSeller, setBestSeller] = React.useState(false);

  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const prod = getAdminProductById(productId);
    if (prod) {
      setMatchedProduct(prod);
      setTitle(prod.title);
      setSlug(prod.slug);
      setPrice(String(prod.price));
      setOriginalPrice(prod.originalPrice ? String(prod.originalPrice) : "");
      setMerchant(prod.merchantSlug);
      setImageUrl(prod.images[0] || "");
      setAffiliateUrl(prod.affiliateUrl);
      setDescription(prod.description);
      setFeatured(prod.featured);
      setBestSeller(prod.bestSeller);
    }
  }, [productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!title || !price || !affiliateUrl) {
      setError("Please fill in Product Title, Price, and Affiliate URL.");
      setLoading(false);
      return;
    }

    const updatedPriceNum = parseFloat(price);
    const updatedOriginalPriceNum = originalPrice ? parseFloat(originalPrice) : undefined;

    const saved = saveAdminProductEdit(matchedProduct?.id || productId, {
      title,
      slug,
      merchantSlug: merchant,
      price: updatedPriceNum,
      originalPrice: updatedOriginalPriceNum,
      images: imageUrl ? [imageUrl, imageUrl, imageUrl] : matchedProduct?.images,
      affiliateUrl,
      description,
      featured,
      bestSeller,
    });

    if (saved) {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/admin/products");
      }, 1000);
    } else {
      setError("Failed to save changes. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-6 hero-glow">
      <div className="flex items-center justify-between">
        <Button asChild variant="outline" size="sm" className="gap-2 text-xs">
          <Link href="/admin/products">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Products Catalog
          </Link>
        </Button>
        <span className="text-xs text-muted-foreground font-mono">Product ID: {productId}</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="glass border-white/10 shadow-glow backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Edit className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold font-display tracking-tight">
                  Edit Product Details
                </CardTitle>
                <CardDescription>Update product metadata, pricing, image, and affiliate link.</CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {error && (
              <div className="p-3 mb-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-3 mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Product updated successfully! Redirecting to catalog...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="title">Product Title *</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Barista Pro Espresso Machine"
                    className="bg-secondary/50 border-border"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">URL Slug *</Label>
                  <Input
                    id="slug"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="bg-secondary/50 border-border font-mono text-xs"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="merchant">Merchant Partner</Label>
                  <Input
                    id="merchant"
                    value={merchant}
                    onChange={(e) => setMerchant(e.target.value)}
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Selling Price (£) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-secondary/50 border-border font-bold"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="originalPrice">Original Price (£) (Optional)</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    step="0.01"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="imageUrl">Product Image URL</Label>
                  <Input
                    id="imageUrl"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="affiliateUrl">Merchant Affiliate Redirect URL *</Label>
                  <Input
                    id="affiliateUrl"
                    value={affiliateUrl}
                    onChange={(e) => setAffiliateUrl(e.target.value)}
                    className="bg-secondary/50 border-border font-mono text-xs"
                    required
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="description">Short Description</Label>
                  <Textarea
                    id="description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-secondary/50 border-border resize-none"
                  />
                </div>
              </div>

              {/* Badges Toggles */}
              <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Product Flags & Badges</p>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    Featured Gift (Homepage Showcase)
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bestSeller}
                      onChange={(e) => setBestSeller(e.target.checked)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    Best Seller Badge
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button asChild variant="outline" size="sm">
                  <Link href="/admin/products">Cancel</Link>
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-md hover:opacity-95"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? "Saving Changes..." : "Save & Update Product"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
