import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import DashboardStats from "@/components/DashboardStats";
import ReferralProgress from "@/components/ReferralProgress";
import ReferralLinkGenerator from "@/components/ReferralLinkGenerator";
import ProductCard from "@/components/ProductCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: products } = useQuery({
    queryKey: ["/api/products"],
  });

  const style = {
    "--sidebar-width": "16rem",
  };

  const featuredProducts = products?.slice(0, 3) || [];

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
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back, {user?.username}! Here's your earnings overview
              </p>
            </div>

            <DashboardStats />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReferralProgress />
              <ReferralLinkGenerator />
            </div>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-2">
                <CardTitle>Featured AI Tools</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setLocation("/ai-tools")}
                  data-testid="button-view-all-products"
                >
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                {featuredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredProducts.map((product: any) => (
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
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No products available yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
