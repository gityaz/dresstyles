import Link from "next/link"
import { Instagram, MessageCircle, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="bg-charcoal text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-gradient-gold">
              DresStyles
            </h3>
            <p className="text-gray-400">
              Elegant Abayas for the Modern Woman. Discover our collection of
              traditional and contemporary designs.
            </p>
            <div className="flex space-x-4">
              <Link
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="hover:text-[#D4AF37]">
                  <Instagram className="h-5 w-5" />
                </Button>
              </Link>
              <Link
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="hover:text-[#D4AF37]">
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              <Link
                href="/gallery"
                className="block text-gray-400 hover:text-[#D4AF37] transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/about"
                className="block text-gray-400 hover:text-[#D4AF37] transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block text-gray-400 hover:text-[#D4AF37] transition-colors"
              >
                Contact
              </Link>
              <Link
                href="#"
                className="block text-gray-400 hover:text-[#D4AF37] transition-colors"
              >
                Size Guide
              </Link>
            </nav>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 mt-1 text-[#D4AF37]" />
                <div className="text-gray-400">
                  <p>{siteConfig.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 mt-1 text-[#D4AF37]" />
                <div className="text-gray-400">
                  <p>{siteConfig.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1 text-[#D4AF37]" />
                <div className="text-gray-400">
                  <p>{siteConfig.contact.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Newsletter</h4>
            <p className="text-gray-400">
              Subscribe to get updates on new collections
            </p>
            <form className="space-y-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
              />
              <Button className="w-full bg-[#D4AF37] hover:bg-[#B8961F] text-charcoal">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © 2024 DresStyles. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-[#D4AF37] transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-[#D4AF37] transition-colors">
              Return Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}