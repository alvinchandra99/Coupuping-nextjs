import { Product } from '@/types'

interface ProductSelectionProps {
  products: Product[]
  selectedProduct: Product | null
  onSelectProduct: (product: Product) => void
  isLoading?: boolean
}

export default function ProductSelection({ 
  products, 
  selectedProduct, 
  onSelectProduct,
  isLoading = false
}: ProductSelectionProps) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold mb-3">
        <span className="px-2 py-1 rounded-md mr-2 text-white bg-accent-tertiary">1</span>
        Pilih Nominal
      </h3>
      <div id="product-list" className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {isLoading ? (
          // Loading skeleton
          Array.from({ length: 6 }).map((_, index) => (
            <div
              key={`loading-${index}`}
              className="product-card animate-pulse"
            >
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-20"></div>
            </div>
          ))
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`product-card ${
                selectedProduct?.id === product.id ? 'selected-card' : ''
              }`}
            >
              {product.badge && (
                <span 
                  className={`absolute top-[-8px] right-[-8px] ${product.badge.color} text-white text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full rotate-12`}
                >
                  {product.badge.text}
                </span>
              )}
              <span className="block font-bold text-sm sm:text-base">{product.name}</span>
              <span className="text-xs text-gray-500">{product.price}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}