// src/app/produkti/loading.tsx
import { ProductsGridSkeleton } from "@/components/ui/Skeleton";

export default function ProductsLoading() {
  return (
    <div className="section-padding bg-ivory">
      <div className="container-luxury">
        <div className="h-px bg-pearl mb-8" />
        <ProductsGridSkeleton count={8} />
      </div>
    </div>
  );
}
