import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import * as Icons from "lucide-react"

type FooterContent = {
  links: string[]
  social: string[]
  certifications: string[]
}

export default function FooterSection({ content }: { content: FooterContent }) {
  return (
    <footer className="w-full bg-gray-800 text-gray-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4">Request a Demo</h3>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-400">
                  Name
                </Label>
                <Input id="name" placeholder="Your Name" className="bg-gray-700 border-gray-600 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-400">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-400">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="How can we help?"
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <Button type="submit" className="w-full">
                Submit
              </Button>
            </form>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                {content.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:text-white">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <div className="flex space-x-4">
                {content.social.map((social) => {
                  const Icon = Icons[social as keyof typeof Icons] || Icons.HelpCircle
                  return (
                    <Link key={social} href="#" aria-label={social}>
                      <Icon className="h-6 w-6 hover:text-white" />
                    </Link>
                  )
                })}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Certifications</h4>
              <ul className="space-y-2">
                {content.certifications.map((cert) => (
                  <li key={cert} className="flex items-center gap-2">
                    <Icons.Award className="h-5 w-5 text-yellow-500" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Source One. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
