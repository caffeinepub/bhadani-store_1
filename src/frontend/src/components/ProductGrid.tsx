import { useListProducts } from '../hooks/useQueries';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { Package } from 'lucide-react';

export function ProductGrid() {
  const { data: products, isLoading } = useListProducts();

  const formatPrice = (price: bigint) => {
    return `$${(Number(price) / 100).toFixed(2)}`;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="p-0">
              <Skeleton className="w-full h-64 rounded-t-lg" />
            </CardHeader>
            <CardContent className="p-4">
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3 mt-1" />
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Skeleton className="h-8 w-24" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Package className="h-24 w-24 text-muted-foreground mb-4" />
        <h3 className="text-2xl font-semibold text-foreground mb-2">No products available</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Check back soon! We're working on adding new products to our store.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card
          key={product.id.toString()}
          className="overflow-hidden hover:shadow-lg transition-shadow"
        >
          <CardHeader className="p-0">
            {product.image ? (
              <img
                src={product.image.getDirectURL()}
                alt={product.name}
                className="w-full h-64 object-cover"
              />
            ) : (
              <div className="w-full h-64 bg-muted flex items-center justify-center">
                <Package className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
          </CardHeader>
          <CardContent className="p-4">
            <CardTitle className="text-xl mb-2 line-clamp-1">{product.name}</CardTitle>
            {product.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {product.description}
              </p>
            )}
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <div className="flex items-center justify-between w-full">
              <span className="text-2xl font-bold text-primary">
                {formatPrice(product.price)}
              </span>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
