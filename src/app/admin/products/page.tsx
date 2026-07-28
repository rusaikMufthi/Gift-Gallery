"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Edit, ExternalLink, Star, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAdminProductsList, saveAdminProductEdit } from "@/services/catalog.service";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const [search, setSearch] = React.useState("");
  const [productsList, setProductsList] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  const loadProducts = React.useCallback(() => {
    setLoading(true);
    const list = getAdminProductsList();
    setProductsList(list);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const filteredProducts = productsList.filter((p: Product) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.merchantSlug.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFeatured = (id: string, currentFeatured: boolean) => {
    saveAdminProductEdit(id, { featured: !currentFeatured });
    setProductsList((prev: Product[]) =>
      prev.map((p: Product) => (p.id === id ? { ...p, featured: !p.featured } : p))
    );
  };

  return (
    <div className="space-y-6 hero-glow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight">Product Catalog Management</h1>
          <p className="text-muted-foreground text-sm">
            Manage product listings, affiliate tracking URLs, pricing, and featured items.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadProducts} disabled={loading} className="text-xs">
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button asChild variant="gradient" size="sm" className="shadow-sm">
            <Link href="/admin/products/new">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>
      </div>

      <Card className="glass border-border/60 shadow-soft">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search products or merchants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-secondary/50 border-border"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> items
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-border text-xs uppercase text-muted-foreground bg-secondary/30">
                  <th className="p-3 font-semibold">Product</th>
                  <th className="p-3 font-semibold">Merchant</th>
                  <th className="p-3 font-semibold">Price</th>
                  <th className="p-3 font-semibold">Commission</th>
                  <th className="p-3 font-semibold">Badges</th>
                  <th className="p-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filteredProducts.map((product: Product) => (
                  <tr key={product.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-border shrink-0 bg-muted">
                          {product.images[0] ? (
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs">No Img</div>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground line-clamp-1">{product.title}</p>
                          <p className="text-xs text-muted-foreground font-mono">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-xs font-medium text-muted-foreground uppercase">
                      {product.merchantSlug}
                    </td>
                    <td className="p-3 font-bold text-foreground">
                      £{product.price.toFixed(2)}
                      {product.originalPrice && (
                        <span className="text-xs font-normal text-muted-foreground line-through ml-1.5">
                          £{product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-medium text-emerald-600 dark:text-emerald-400">
                      {(product.commission * 100).toFixed(0)}%
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          onClick={() => toggleFeatured(product.id, product.featured)}
                          className="cursor-pointer"
                        >
                          <Badge variant={product.featured ? "default" : "outline"} className="text-[10px] gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            {product.featured ? "Featured" : "Regular"}
                          </Badge>
                        </button>
                        {product.bestSeller && (
                          <Badge variant="secondary" className="text-[10px]">Best Seller</Badge>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button asChild variant="ghost" size="icon" className="h-8 w-8" title="Test Outbound Link">
                          <Link href={`/go/${product.slug}`} target="_blank">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        </Button>
                        <Button asChild variant="ghost" size="icon" className="h-8 w-8 text-primary" title="Edit Product">
                          <Link href={`/admin/products/${product.id}/edit`}>
                            <Edit className="w-3.5 h-3.5" />
                          </Link>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
