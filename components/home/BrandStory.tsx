"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { slideInFromLeft, slideInFromRight } from "@/lib/animations"

export function BrandStory() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-overlay" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={slideInFromLeft}
            className="space-y-6"
          >
            <div className="inline-block">
              <span className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">
                Our Story
              </span>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#B8961F] mt-2" />
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal">
              Where Tradition Meets{" "}
              <span className="text-gradient-gold">Elegance</span>
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed">
              At DresStyles, we believe that modesty and fashion are not mutually
              exclusive. Our journey began with a simple vision: to create abayas
              that honor tradition while embracing contemporary aesthetics.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              Each piece in our collection is carefully crafted with attention to
              detail, using premium fabrics and timeless designs. We celebrate the
              modern woman who values both her heritage and her personal style.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <motion.div
                  whileInView={{ scale: [0, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl font-bold text-[#D4AF37]"
                >
                  500+
                </motion.div>
                <p className="text-sm text-gray-600 mt-1">Happy Customers</p>
              </div>
              <div className="text-center">
                <motion.div
                  whileInView={{ scale: [0, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-3xl font-bold text-[#D4AF37]"
                >
                  50+
                </motion.div>
                <p className="text-sm text-gray-600 mt-1">Unique Designs</p>
              </div>
              <div className="text-center">
                <motion.div
                  whileInView={{ scale: [0, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-bold text-[#D4AF37]"
                >
                  100%
                </motion.div>
                <p className="text-sm text-gray-600 mt-1">Premium Quality</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={slideInFromRight}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-smooth-lg">
              <Image
                src={`${process.env.NODE_ENV === 'production' ? '/dresstyles' : ''}/images/placeholder/brand-story.png`}
                alt="DresStyles Brand Story"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#D4AF37] rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#D4AF37] rounded-br-2xl" />

            {/* Floating Arabic Text */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute top-8 right-8 font-arabic text-2xl text-[#D4AF37] opacity-40"
            >
              الجمال
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}