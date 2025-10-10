"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ShoppingBag, Heart, Share2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ProductModalProps {
  isOpen: boolean
  onClose: () => void
  product: {
    id: string
    name: string
    category: string
    description: string
    price: number
    images: string[]
    sizes: string[]
    colors: string[]
    materials: string
  } | null
}

export function ProductModal({ isOpen, onClose, product }: ProductModalProps) {
  if (!product) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] p-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Product Images */}
            <div className="relative h-[400px] md:h-full">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="absolute top-4 right-4 bg-white/80 hover:bg-white md:hidden"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Product Details */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="hidden md:flex justify-between items-start">
                <div>
                  <DialogTitle className="text-2xl font-display font-bold text-charcoal">
                    {product.name}
                  </DialogTitle>
                  <Badge variant="outline" className="mt-2">
                    {product.category}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="md:hidden">
                <DialogTitle className="text-2xl font-display font-bold text-charcoal">
                  {product.name}
                </DialogTitle>
                <Badge variant="outline" className="mt-2">
                  {product.category}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-[#D4AF37]">
                  ${product.price}
                </span>
                <div className="flex space-x-2">
                  <Button variant="outline" size="icon">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="sizes">Sizes</TabsTrigger>
                  <TabsTrigger value="materials">Materials</TabsTrigger>
                </TabsList>
                <TabsContent value="details" className="mt-4">
                  <p className="text-gray-600">{product.description}</p>
                </TabsContent>
                <TabsContent value="sizes" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <Badge
                        key={size}
                        variant="outline"
                        className="px-4 py-2 text-sm cursor-pointer hover:bg-[#D4AF37] hover:text-white"
                      >
                        {size}
                      </Badge>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="materials" className="mt-4">
                  <p className="text-gray-600">{product.materials}</p>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm text-gray-500">
                      • Machine washable at 30°C
                    </p>
                    <p className="text-sm text-gray-500">
                      • Iron on low heat
                    </p>
                    <p className="text-sm text-gray-500">
                      • Do not bleach
                    </p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="space-y-2">
                <h4 className="font-semibold">Available Colors:</h4>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <Badge
                      key={color}
                      variant="outline"
                      className="px-3 py-1"
                    >
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-3">
                <Button
                  size="lg"
                  className="w-full bg-[#D4AF37] hover:bg-[#B8961F] text-charcoal font-semibold"
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Contact for Inquiry
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(
                    `https://wa.me/1234567890?text=I'm interested in ${product.name}`,
                    "_blank"
                  )}
                >
                  WhatsApp Inquiry
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}