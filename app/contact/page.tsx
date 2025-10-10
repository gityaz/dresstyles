"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/shared/ContactForm"
import { siteConfig } from "@/config/site"
import { fadeInUp, slideInFromLeft, slideInFromRight, staggerContainer } from "@/lib/animations"
import Link from "next/link"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: siteConfig.contact.phone,
    action: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    title: "Email",
    details: siteConfig.contact.email,
    action: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: MapPin,
    title: "Address",
    details: siteConfig.contact.address,
    action: "#",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: `Weekdays: ${siteConfig.contact.hours.weekdays}\nWeekends: ${siteConfig.contact.hours.weekends}`,
    action: "#",
  },
]

export default function Contact() {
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
              Get in <span className="text-gradient-gold">Touch</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600"
            >
              We&apos;d love to hear from you. Send us a message and we&apos;ll respond
              within 24 hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={slideInFromLeft}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-display font-bold text-charcoal mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 mb-8">
                  Reach out to us through any of these channels, and our team
                  will be happy to assist you.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-0 shadow-smooth hover:shadow-smooth-lg transition-all duration-300">
                      <CardContent className="p-4">
                        <a
                          href={item.action}
                          className="flex items-start space-x-4 hover:text-[#D4AF37] transition-colors"
                        >
                          <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <item.icon className="h-5 w-5 text-[#D4AF37]" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-charcoal mb-1">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm whitespace-pre-line">
                              {item.details}
                            </p>
                          </div>
                        </a>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-6">
                <h3 className="font-semibold text-charcoal mb-4">
                  Connect With Us
                </h3>
                <div className="flex space-x-4">
                  <Link
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37]"
                    >
                      <Instagram className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link
                    href={siteConfig.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37]"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={slideInFromRight}
              className="lg:col-span-2"
            >
              <Card className="border-0 shadow-smooth-lg">
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-2xl font-display font-bold text-charcoal mb-6">
                    Send us a Message
                  </h2>
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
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
              Visit Our Store
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Experience our collection in person at our showroom
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-smooth-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose/20 to-sage/20 flex items-center justify-center">
              <p className="text-gray-400 text-lg">Map Placeholder</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}