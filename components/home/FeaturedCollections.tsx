"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

export function FeaturedCollections() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-sand/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-4"
          >
            Featured Collections
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Explore our curated collections, each designed to celebrate your unique style
            while honoring tradition.
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              variants={fadeInUp}
              custom={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="overflow-hidden shadow-smooth hover:shadow-smooth-lg transition-all duration-300 border-0">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  {/* Overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end"
                  >
                    <div className="p-6 text-white w-full">
                      <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                      <p className="text-sm text-gray-200 mb-4">
                        {category.description}
                      </p>
                      <Link href={`/gallery?category=${category.id}`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="bg-[#D4AF37] hover:bg-[#B8961F] text-charcoal"
                        >
                          View Collection
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-charcoal mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{category.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/gallery">
            <Button
              size="lg"
              variant="outline"
              className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
            >
              View All Collections
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}