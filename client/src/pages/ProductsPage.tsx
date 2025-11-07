import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import ProductCard from "@/components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

export default function ProductsPage() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  
  const { data: products, isLoading } = useQuery({
    queryKey: ["/api/products", { category }],
  });

  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </header>
          
          <main className="flex-1 overflow-auto p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">AI Tools Marketplace</h1>
              <p className="text-muted-foreground">
                Premium AI tools at unbeatable prices. Buy low, sell high!
              </p>
            </div>

            <Tabs value={category || "all"} onValueChange={(v) => setCategory(v === "all" ? undefined : v)}>
              <TabsList>
                <TabsTrigger value="all">All Tools</TabsTrigger>
                <TabsTrigger value="AI Tools">AI Tools</TabsTrigger>
                <TabsTrigger value="E-Commerce">E-Commerce</TabsTrigger>
                <TabsTrigger value="Group Buying">Group Buying</TabsTrigger>
              </TabsList>
            </Tabs>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading products...</p>
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product: any) => (
                  <ProductCard 
                    key={product.id}
                    title={product.title}
                    originalPrice={parseFloat(product.originalPrice)}
                    discountedPrice={parseFloat(product.discountedPrice)}
                    resaleMin={parseFloat(product.resaleMin)}
                    resaleMax={parseFloat(product.resaleMax)}
                    category={product.category}
                    image={product.imageUrl}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products available yet.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
