import { Facebook, Instagram, Twitter, LocationEdit } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-white py-12 px-0"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image className=" bg-yellow-300 rounded-xl" src="/favicon.ico" alt="logo" width={40} height={40} />
              <h3 className="font-cinzel text-2xl text-black font-bold">Dazzling Screens</h3>
            </div>
            <p className="text-gray-800">
              Creating unforgettable cinematic experiences for your special
              moments. Where celebrations meet luxury.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-xl text-gray-800 font-bold mb-4">Quick Links</h4>
            <div className="space-y-3">
              {["Home", "Gallery", "Join Waitlist", "About Us", "Contact Us"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-gray-800 hover:text-yellow-300 transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>

           {/* Policies */}
          <div>
            <h4 className="font-cinzel text-xl text-gray-800 font-bold mb-4">Policies</h4>
            <div className="space-y-3">
              {["Terms & Conditions", "Privacy Policy", "Refund Policy", "Cancellation Policy"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-gray-800 hover:text-yellow-300 transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Social Icons */}
          <div>
            <h4 className="font-cinzel text-xl text-gray-800 font-bold mb-4">Follow Us</h4>

            <div className="flex gap-3">
              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 border border-transparent rounded-full flex items-center justify-center 
                text-gray-800 bg-yellow-300 hover:border-gray-800 hover:bg-amber-50 duration-500 transition-all"
              >
               <Facebook size={20} />

              </a>

              {/* Twitter */}
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-transparent flex items-center justify-center 
                text-gray-800 bg-yellow-300 hover:border-gray-800 hover:bg-amber-50 duration-500 transition-all"
              >
                <Twitter size={20} />
              </a>

              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-transparent flex items-center justify-center 
                text-gray-800 bg-yellow-300 hover:border-gray-800 hover:bg-amber-50 duration-500 transition-all"
              >
                <Instagram size={20} />
              </a>
            </div>
            <h1 className=" font-cinzel text-xl text-gray-800 font-bold pb-2 pt-3">Address</h1>
            <p className=" text- text-gray-600"><span><LocationEdit size={20} className="inline mr-2" /></span>B-299 ff Saraswati Vihar Ring Road Pitampura Delhi 110034.</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-800">
            © 2024 Dazzling Screens. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
