import Link from "next/link"
import Image from "next/image"

const ICON_URL = "/images/crosshaven-icon.svg"

const footerLinks = {
  navigation: [
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#team" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Careers", href: "#careers" },
  ],
  connect: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Get in Touch", href: "#contact" },
  ],
  legal: [
    { label: "Terms of Use", href: "#terms" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Disclosures", href: "#disclosures" },
  ],
}

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-primary-foreground/95 flex items-center justify-center">
                <Image
                  src={ICON_URL || "/placeholder.svg"}
                  alt="Crosshaven"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                  unoptimized
                />
              </div>
            </div>
            <p className="text-sm text-primary-foreground/55 max-w-xs leading-relaxed">
              Ready to explore what's next? We're always eager to connect with exceptional teams shaping the future.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-widest mb-5 text-primary-foreground/35">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/55 hover:text-primary-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-widest mb-5 text-primary-foreground/35">
              Connect
            </h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/55 hover:text-primary-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-widest mb-5 text-primary-foreground/35">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/55 hover:text-primary-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-primary-foreground/35">
            © {new Date().getFullYear()} Crosshaven Partners LP. All rights reserved.
          </p>
          <p className="text-[13px] text-primary-foreground/35 tracking-wide">New York • San Francisco • London</p>
        </div>

        {/* Grazic Credit */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-gray-500/60 tracking-wide">
            © Grazic 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
