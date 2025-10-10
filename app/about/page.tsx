"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Heart, Scissors, Award } from "lucide-react"
import { fadeInUp, slideInFromLeft, slideInFromRight, staggerContainer } from "@/lib/animations"

const values = [
  {
    icon: Heart,
    title: "Modesty",
    description: "We believe in celebrating beauty through modesty and elegance.",
  },
  {
    icon: Scissors,
    title: "Craftsmanship",
    description: "Every piece is meticulously crafted with attention to detail.",
  },
  {
    icon: Sparkles,
    title: "Quality",
    description: "We use only premium fabrics and materials for lasting elegance.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Committed to exceeding expectations in every creation.",
  },
]

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Started with a vision to redefine modest fashion.",
  },
  {
    year: "2020",
    title: "First Collection",
    description: "Launched our signature traditional collection.",
  },
  {
    year: "2022",
    title: "Expansion",
    description: "Introduced contemporary designs for modern women.",
  },
  {
    year: "2024",
    title: "Today",
    description: "Serving customers worldwide with premium abayas.",
  },
]

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-sand/30 to-white overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-4"
            >
              About <span className="text-gradient-gold">DresStyles</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600"
            >
              A journey of passion, tradition, and modern elegance
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={slideInFromLeft}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal">
                Our Story
              </h2>
              <p className="text-gray-700 leading-relaxed">
                DresStyles was born from a deep appreciation for the timeless
                elegance of traditional abayas and a vision to make them
                accessible to the modern woman. Our founder, inspired by her
                own journey of finding the perfect balance between modesty and
                style, set out to create a brand that celebrates both.
              </p>
              <p className="text-gray-700 leading-relaxed">
                What started as a small collection has grown into a
                comprehensive range of abayas that cater to different tastes
                and occasions. From traditional designs that honor our heritage
                to contemporary pieces that push boundaries, each creation
                tells a story of craftsmanship and care.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we are proud to serve women who value quality, elegance,
                and modesty. Our commitment remains unchanged: to provide
                beautiful, well-crafted abayas that make every woman feel
                confident and elegant.
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={slideInFromRight}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-smooth-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-rose/30 to-sage/30 flex items-center justify-center">
                  <p className="text-gray-400 text-center">
                    Founder Image
                    <br />
                    (800x1000)
                  </p>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-[#D4AF37] rounded-tr-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-4 border-l-4 border-[#D4AF37] rounded-bl-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              className="text-3xl md:text-4xl font-display font-bold text-charcoal mb-4"
            >
              Our Values
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              The principles that guide every stitch, every design, and every
              interaction
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, index) => (
              <motion.div key={value.title} variants={fadeInUp} custom={index}>
                <Card className="h-full shadow-smooth hover:shadow-smooth-lg transition-all duration-300 border-0">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                      <value.icon className="h-8 w-8 text-[#D4AF37]" />
                    </div>
                    <h3 className="text-xl font-semibold text-charcoal mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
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
              className="text-3xl md:text-4xl font-display font-bold text-charcoal mb-4"
            >
              Our Journey
            </motion.h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right mr-8">
                  <span className="text-2xl font-bold text-[#D4AF37]">
                    {item.year}
                  </span>
                </div>
                <div className="relative flex-grow pl-8 border-l-2 border-[#D4AF37]/30">
                  <div className="absolute -left-2 top-2 w-4 h-4 bg-[#D4AF37] rounded-full" />
                  <h3 className="text-xl font-semibold text-charcoal mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              className="text-3xl md:text-4xl font-display font-bold text-charcoal mb-4"
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              The creative minds behind every collection
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[
              { name: "Sarah Ahmed", role: "Founder & Creative Director" },
              { name: "Fatima Hassan", role: "Head of Design" },
              { name: "Aisha Ibrahim", role: "Production Manager" },
            ].map((member, index) => (
              <motion.div
                key={member.name}
                variants={fadeInUp}
                custom={index}
                className="text-center"
              >
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-smooth">
                  <div className="absolute inset-0 bg-gradient-to-br from-rose/30 to-sage/30 flex items-center justify-center">
                    <p className="text-gray-400">Team Photo</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-charcoal mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}