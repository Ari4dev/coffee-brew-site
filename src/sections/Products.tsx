import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Coffee, MessageCircle, Star, Clock, Users } from "lucide-react";
import { catalog, ProductItem } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";
import { openWhatsAppOrder } from "@/lib/whatsapp";
import coffeeProductsImage from "@/assets/coffee-products.jpg";
import { useState } from "react";

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOrderProduct = (product: ProductItem, categoryId: string) => {
    const variant = categoryId === "beans" ? "Biji / Giling" : "Cup";
    const price = product.priceIDR > 0 ? formatIDR(product.priceIDR) + (product.unit ? ` ${product.unit}` : "") : undefined;
    
    openWhatsAppOrder({
      productName: product.name,
      variant: categoryId === "custom" ? undefined : variant,
      quantity: 1,
      note: "-",
      price
    });
  };

  const handleShowDetail = (product: ProductItem) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };

  const getProductFeatures = (product: ProductItem, categoryId: string) => {
    const features = [];
    if (product.bestSeller) features.push("Best Seller");
    if (categoryId === "beans") {
      features.push("Fresh Roasted", "Premium Quality");
      if (product.name.includes("Organik")) features.push("Organic");
      if (product.name.includes("Petik Merah")) features.push("Hand Picked");
    } else {
      features.push("Fresh Made", "Ready to Drink");
    }
    return features;
  };

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900 mb-6">
            Koleksi Kopi Premium
          </h2>
          <p className="text-lg text-coffee-600 leading-relaxed">
            Setiap varian dipilih dengan cermat dan disangrai fresh setiap hari untuk memberikan pengalaman kopi terbaik untuk Anda.
          </p>
        </div>

        {/* Products by Category */}
        <div className="space-y-16">
          {catalog.map((category, categoryIndex) => (
            <div key={category.id} className={`animate-fade-in-up animate-delay-${categoryIndex * 100}`}>
              {/* Category Header */}
              <div className="mb-8">
                <h3 className="font-heading text-2xl font-semibold text-coffee-900 mb-2">
                  {category.name}
                </h3>
                <div className="w-20 h-1 bg-gradient-to-r from-accent-brand-500 to-accent-brand-600 rounded-full"></div>
              </div>

              {/* Products Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((product, index) => (
                  <Card 
                    key={product.id}
                    className={`group overflow-hidden shadow-warm hover:shadow-glow transition-smooth transform hover:-translate-y-2 animate-stagger-${index + 1} cursor-pointer`}
                    onClick={() => handleShowDetail(product)}
                  >
                    <div className="relative">
                      <img
                        src={coffeeProductsImage}
                        alt={`${product.name} - Kopi premium hi_coffee_97km`}
                        className="w-full h-56 object-cover group-hover:scale-105 transition-smooth aspect-square"
                      />
                      {product.bestSeller && (
                        <Badge
                          className="absolute top-4 left-4 bg-accent-brand-500 text-coffee-900 font-semibold"
                        >
                          Best Seller
                        </Badge>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth"></div>
                    </div>

                    <CardContent className="p-6 space-y-4">
                      {/* Product Info */}
                      <div className="space-y-2">
                        <h4 className="font-heading text-xl font-semibold text-coffee-900">
                          {product.name}
                        </h4>
                        
                        {product.description && (
                          <p className="text-coffee-600 text-sm leading-relaxed">
                            {product.description}
                          </p>
                        )}
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-coffee-200">
                        <div className="space-y-1">
                          <div className="font-heading text-2xl font-bold text-coffee-900">
                            {formatIDR(product.priceIDR)}
                          </div>
                          {product.unit && (
                            <div className="text-xs text-coffee-500">{product.unit}</div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-coffee-700 border-coffee-300 hover:bg-coffee-50"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleShowDetail(product);
                            }}
                          >
                            Detail
                          </Button>
                          <Button
                            variant="whatsapp"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOrderProduct(product, category.id);
                            }}
                            aria-label={`Order ${product.name} via WhatsApp`}
                            className="flex items-center gap-2"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Order
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-up">
          <p className="text-coffee-600 mb-6">
            Tidak menemukan varian yang Anda cari?
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              const customProduct: ProductItem = {
                id: "custom",
                name: "Custom Order",
                priceIDR: 0,
                unit: "",
                bestSeller: false,
                image: "",
                description: "Konsultasi untuk pesanan khusus"
              };
              handleOrderProduct(customProduct, "custom");
            }}
            aria-label="Tanya custom order via WhatsApp"
          >
            Tanya Custom Order
          </Button>
        </div>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-2xl text-coffee-900">
                  {selectedProduct.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Product Image */}
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={coffeeProductsImage}
                    alt={selectedProduct.name}
                    className="w-full h-64 object-cover"
                  />
                  {selectedProduct.bestSeller && (
                    <Badge className="absolute top-4 left-4 bg-accent-brand-500 text-coffee-900 font-semibold">
                      <Star className="h-3 w-3 mr-1" />
                      Best Seller
                    </Badge>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading text-3xl font-bold text-coffee-900 mb-2">
                        {formatIDR(selectedProduct.priceIDR)}
                      </h3>
                      {selectedProduct.unit && (
                        <p className="text-coffee-500 text-sm">{selectedProduct.unit}</p>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  {selectedProduct.description && (
                    <div className="space-y-2">
                      <h4 className="font-semibold text-coffee-900 flex items-center gap-2">
                        <Coffee className="h-4 w-4" />
                        Deskripsi Produk
                      </h4>
                      <p className="text-coffee-600 leading-relaxed">
                        {selectedProduct.description}
                      </p>
                    </div>
                  )}

                  {/* Product Features */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-coffee-900 flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      Keunggulan
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {getProductFeatures(selectedProduct, catalog.find(cat => 
                        cat.items.some(item => item.id === selectedProduct.id)
                      )?.id || '').map((feature, index) => (
                        <Badge key={index} variant="secondary" className="bg-coffee-100 text-coffee-800">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-coffee-50 rounded-lg">
                    <div className="text-center">
                      <Clock className="h-5 w-5 mx-auto mb-1 text-accent-brand-500" />
                      <p className="text-xs text-coffee-600">Fresh Daily</p>
                    </div>
                    <div className="text-center">
                      <Users className="h-5 w-5 mx-auto mb-1 text-accent-brand-500" />
                      <p className="text-xs text-coffee-600">UMKM Lokal</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="whatsapp"
                      className="flex-1"
                      onClick={() => {
                        const categoryId = catalog.find(cat => 
                          cat.items.some(item => item.id === selectedProduct.id)
                        )?.id || '';
                        handleOrderProduct(selectedProduct, categoryId);
                        setIsDialogOpen(false);
                      }}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Order via WhatsApp
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Tutup
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Products;