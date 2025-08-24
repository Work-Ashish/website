"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, Briefcase } from "lucide-react"
import { servicesData } from "@/lib/data"

const products = [
  { name: "HiringNow", href: "/products/hiringnow" },
  { name: "mPool", href: "/products/mpool" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">Source One</span>
            </Link>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
              About Us
            </Link>
            <div className="relative group">
              <button className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute hidden group-hover:block w-64 bg-white shadow-lg rounded-md mt-2 py-2 z-10">
                {servicesData.map((service) => (
                  <Link
                    key={service.name}
                    href={`/services/${service.slug}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="relative group">
              <button className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                Products <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute hidden group-hover:block w-48 bg-white shadow-lg rounded-md mt-2 py-2 z-10">
                {products.map((product) => (
                  <Link
                    key={product.name}
                    href={product.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/careers" className="text-gray-600 hover:text-blue-600 transition-colors">
              Careers
            </Link>
          </nav>
          <div className="hidden md:block">
            <Button asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            >
              About Us
            </Link>
            {/* Mobile dropdowns could be implemented with disclosure components */}
            <p className="px-3 py-2 text-base font-medium text-gray-500">Services</p>
            {servicesData.map((service) => (
              <Link
                key={service.name}
                href={`/services/${service.slug}`}
                className="block pl-6 pr-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-gray-50"
              >
                {service.name}
              </Link>
            ))}
            <p className="px-3 py-2 text-base font-medium text-gray-500">Products</p>
            {products.map((product) => (
              <Link
                key={product.name}
                href={product.href}
                className="block pl-6 pr-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-gray-50"
              >
                {product.name}
              </Link>
            ))}
            <Link
              href="/careers"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            >
              Careers
            </Link>
            <div className="pt-4 pb-2 px-2">
              <Button asChild className="w-full">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
