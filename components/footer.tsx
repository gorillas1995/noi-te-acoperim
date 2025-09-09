import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Poppins } from "next/font/google";

// Brand font
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export function Footer() {
  return (
    <footer
      className={`${poppins.className} bg-gradient-to-br from-emerald-700 to-emerald-900 text-gray-100`}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-white text-emerald-800 p-2 rounded">
                <span className="font-bold text-lg">NA</span>
              </div>
              <div>
                <div className="font-bold">Noi te acoperim</div>
                <div className="text-sm text-gray-200">
                  Servicii complete acoperișuri
                </div>
              </div>
            </div>
            <p className="text-gray-200 text-sm mb-4">
              Servicii complete pentru acoperișuri: montaj, reparații,
              hidroizolații, mansardări și dulgherie, cu experiență de peste 15
              ani.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-200">
              <Clock className="h-4 w-4" />
              <span>Urgențe 24/7</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Servicii Principale</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <Link
                  href="/montaj-acoperisuri"
                  className="hover:text-white transition-colors"
                >
                  Montaj Acoperișuri
                </Link>
              </li>
              <li>
                <Link
                  href="/reparatii-acoperisuri"
                  className="hover:text-white transition-colors"
                >
                  Reparații Acoperișuri
                </Link>
              </li>
              <li>
                <Link
                  href="/dulgherie-acoperis"
                  className="hover:text-white transition-colors"
                >
                  Dulgherie
                </Link>
              </li>
              <li>
                <Link
                  href="/servicii/montaj-tigla-ceramica"
                  className="hover:text-white transition-colors"
                >
                  Montaj Țiglă Ceramică
                </Link>
              </li>
              <li>
                <Link
                  href="/servicii/reparatii-urgenta"
                  className="hover:text-white transition-colors"
                >
                  Reparații Urgență
                </Link>
              </li>
              <li>
                <Link
                  href="/servicii/hidroizolatii"
                  className="hover:text-white transition-colors"
                >
                  Hidroizolații Terase
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a
                  href="tel:+40734591048"
                  className="hover:text-white transition-colors"
                >
                  0734 591 048
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:contact@montaj-acoperisuri.ro"
                  className="hover:text-white transition-colors"
                >
                  noiteacoperiml@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  Strada Sfinții Constantin și Elena nr. 30, Sector 1, București
                </span>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-semibold mb-4">Zone de Acoperire</h3>
            <ul className="space-y-1 text-sm text-gray-200">
              <li>București (toate sectoarele)</li>
              <li>Ilfov</li>
              <li>Prahova</li>
              <li>Dâmbovița</li>
              <li>Giurgiu</li>
              <li>Călărași</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-800 mt-8 pt-8 text-center text-sm text-gray-200">
          <p>
            &copy; {new Date().getFullYear()} Noi te acoperim. Toate drepturile
            rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
