"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  id: string
  name: string
  category: string
  image: string
  price?: number
  onClick: () => void
}

export function ProductCard({ id, name, category, image, price, onClick }: ProductCardProps) {
  return (
    <motion.div
      layoutId={`product-${id}`}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden shadow-smooth hover:shadow-smooth-lg transition-all duration-300 border-0">
        <div className="relative aspect-[3/4]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />

          {/* Quick View Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
          >
            <div className="text-white w-full">
              <p className="text-sm font-medium">Click to view details</p>
            </div>
          </motion.div>

          {/* Category Badge */}
          <Badge className="absolute top-4 left-4 bg-white/90 text-charcoal">
            {category}
          </Badge>
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-charcoal mb-2 line-clamp-1">{name}</h3>
          {price && (
            <p className="text-[#D4AF37] font-semibold text-lg">${price}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}