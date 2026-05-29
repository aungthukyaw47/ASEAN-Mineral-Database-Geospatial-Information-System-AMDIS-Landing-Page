import { AMDIS_PORTAL_URL } from "@/lib/constants";
import { Globe2, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#members", label: "ASEAN Members" },
  { href: AMDIS_PORTAL_URL, label: "GIS Portal", external: true },
  { href: "#contact", label: "Contact" },
];

const RELATED_ORGS = ["AMMin", "ASOMM", "AMCAP", "CCOP", "GSJ", "JICA"];

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-primary-dark text-white"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-light-green" aria-hidden />
              </div>
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_ASEAN.svg/320px-Flag_of_ASEAN.svg.png"
                alt="ASEAN"
                width={56}
                height={36}
                className="h-9 w-auto"
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              ASEAN Mineral Database and Geospatial Information System — a
              regional platform for mineral resource transparency and
              sustainable investment.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-accent-gold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-accent-gold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-light-green" />
                <span>
                  Geological Survey of Japan (GSJ)
                  <br />
                  ASEAN Minerals Cooperation Programme
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-light-green" />
                <a
                  href="mailto:info@example.com"
                  className="hover:text-white transition-colors"
                >
                  Contact via GSJ / CCOP
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-accent-gold mb-4">
              Related Organizations
            </h3>
            <div className="flex flex-wrap gap-2">
              {RELATED_ORGS.map((org) => (
                <span
                  key={org}
                  className="px-3 py-1 text-xs font-medium bg-white/10 rounded-full border border-white/10"
                >
                  {org}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} AMDIS — ASEAN Mineral Database &
            Geospatial Information System. All rights reserved.
          </p>
          <p className="text-center md:text-right">
            Developed under ASEAN Minerals Cooperation · GSi / CCOP / GSJ
          </p>
        </div>
      </div>
    </footer>
  );
}
