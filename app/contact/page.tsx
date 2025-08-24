"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Mail, MapPin, Phone } from "lucide-react"
import { useState, type FormEvent } from "react"

export default function ContactPage() {
  const { toast } = useToast()
  const [status, setStatus] = useState("idle")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("loading")
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setStatus("success")
    toast({
      title: "Enquiry Sent!",
      description: "Thank you for contacting us. We will get back to you shortly.",
    })
    const form = event.target as HTMLFormElement
    form.reset()
    setStatus("idle")
  }

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">Get In Touch</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We're here to help. Contact us for any enquiries or to discuss how we can support your business.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Contact Information</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  Reach out to us through any of the following channels.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-700 dark:text-gray-200">Our Address</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Source One Management Services Pvt. Ltd., Bangalore, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-700 dark:text-gray-200">Phone</h3>
                  <p className="text-gray-600 dark:text-gray-300">+91-80-4245-4444</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-700 dark:text-gray-200">Email</h3>
                  <p className="text-gray-600 dark:text-gray-300">info@msourceone.com</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required rows={5} />
                </div>
                <Button type="submit" className="w-full" disabled={status === "loading"}>
                  {status === "loading" ? "Sending..." : "Send Enquiry"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
