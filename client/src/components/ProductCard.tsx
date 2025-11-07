import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  title: string;
  originalPrice: number;
  discountedPrice: number;
  resaleMin: number;
  resaleMax: number;
  category: string;
  image?: string;
}

export default function ProductCard({
  title,
  originalPrice,
  discountedPrice,
  resaleMin,
  resaleMax,
  category,
  image
}: ProductCardProps) {
  const savings = originalPrice - discountedPrice;
  const profitPotential = resaleMax - discountedPrice;

  return (
    <Card className="hover-elevate overflow-hidden" data-testid="card-product">
      <div className="aspect-square bg-muted relative overflow-hidden">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingCart className="w-16 h-16 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="space-y-2">
        <h3 className="font-semibold text-lg line-clamp-2" data-testid="text-product-title">
          {title}
        </h3>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary" data-testid="text-discounted-price">
              ₹{discountedPrice.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground line-through">
              ₹{originalPrice.toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-green-600 font-medium">
            Save ₹{savings.toLocaleString()}
          </p>
        </div>
        
        <div className="pt-2 border-t space-y-1">
          <p className="text-xs text-muted-foreground">Resale Range</p>
          <p className="text-sm font-semibold" data-testid="text-resale-range">
            ₹{resaleMin.toLocaleString()} - ₹{resaleMax.toLocaleString()}
          </p>
          <p className="text-xs text-green-600">
            Profit up to ₹{profitPotential.toLocaleString()}
          </p>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full" 
          data-testid="button-add-to-cart"
          onClick={() => console.log(`Add ${title} to cart`)}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
