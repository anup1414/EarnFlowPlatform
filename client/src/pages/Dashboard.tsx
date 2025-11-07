import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import DashboardStats from "@/components/DashboardStats";
import ReferralProgress from "@/components/ReferralProgress";
import ReferralLinkGenerator from "@/components/ReferralLinkGenerator";
import ProductCard from "@/components/ProductCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

//todo: remove mock functionality
const mockProducts = [
  {
    title: "AI Writing Assistant Pro",
    originalPrice: 12000,
    discountedPrice: 250,
    resaleMin: 500,
    resaleMax: 900,
    category: "AI Tools"
  },
  {
    title: "SEO Optimization Suite",
    originalPrice: 8000,
    discountedPrice: 200,
    resaleMin: 400,
    resaleMax: 700,
    category: "AI Tools"
  },
  {
    title: "Video Editing AI Tool",
    originalPrice: 15000,
    discountedPrice: 300,
    resaleMin: 600,
    resaleMax: 1000,
    category: "AI Tools"
  }
];

export default function Dashboard() {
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
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back! Here's your earnings overview
              </p>
            </div>

            <DashboardStats />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReferralProgress />
              <ReferralLinkGenerator />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Featured AI Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockProducts.map((product, index) => (
                    <ProductCard key={index} {...product} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
