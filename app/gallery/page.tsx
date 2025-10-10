"use client"

import { Suspense, useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/gallery/ProductCard"
import { ProductModal } from "@/components/gallery/ProductModal"
import { FilterBar } from "@/components/gallery/FilterBar"
import { products } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

function GalleryContent() {
  const searchParams = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Get category from URL params
  useEffect(() => {
    const category = searchParams.get("category")
    if (category) {
      setSelectedCategory(category)
    }
  }, [searchParams])

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = products.filter((p) => p.category === selectedCategory)
    }

    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    return sorted
  }, [selectedCategory, sortBy])

  const handleProductClick = (product: typeof products[0]) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-sand/30 to-white">
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-4"
            >
              Our <span className="text-gradient-gold">Collection</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Discover timeless elegance in every piece, crafted with care and
              designed for the modern woman who values both style and modesty.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <FilterBar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            productCount={filteredAndSortedProducts.length}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + sortBy}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredAndSortedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  variants={fadeInUp}
                  custom={index}
                  layout
                >
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    category={product.category}
                    image={product.images[0]}
                    price={product.price}
                    onClick={() => handleProductClick(product)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredAndSortedProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500">No products found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedProduct(null)
        }}
        product={selectedProduct}
      />
    </div>
  )
}

export default function Gallery() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-20" />}>
      <GalleryContent />
    </Suspense>
  )
}