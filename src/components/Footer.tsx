import Button from "./Button";
import logo from "../assets/footerLogo.png";
import facebook from "../assets/facebook.png";
import insta from "../assets/instagram.png";
import whatsapp from "../assets/whatsapp.png";
import youtube from "../assets/youtube.png";

const Footer = () => {
  return (
    <footer className="bg-white">
      {/* Top Section */}
      <div className="flex flex-col justify-center items-center gap-5 text-center py-10 px-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#263238]">
          Pellentesque suscipit
          <br /> fringilla libero eu.
        </h1>
        <Button btnText="Get a Demo" />
      </div>

      {/* Bottom Section */}
      <div className="bg-[#263238] py-10 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto text-gray-300">
          {/* Left - Logo + socials */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Nexcent" className="h-6 w-6" />
              <h2 className="text-lg sm:text-xl font-bold text-white">Nexcent</h2>
            </div>
            <p className="text-xs sm:text-sm">Copyright © 2020 Landify UI Kit.</p>
            <p className="text-xs sm:text-sm">All rights reserved</p>

            {/* Socials */}
            <div className="flex gap-4 pt-2">
              <a href="#">
                <img src={insta} alt="Instagram" className="h-5 w-5" />
              </a>
              <a href="#">
                <img src={whatsapp} alt="WhatsApp" className="h-5 w-5" />
              </a>
              <a href="#">
                <img src={facebook} alt="Facebook" className="h-5 w-5" />
              </a>
              <a href="#">
                <img src={youtube} alt="YouTube" className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#">About us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Testimonials</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#">Help center</a></li>
              <li><a href="#">Terms of service</a></li>
              <li><a href="#">Legal</a></li>
              <li><a href="#">Privacy policy</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-3">Stay up to date</h3>
            <div className="flex items-center bg-gray-700 rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-3 py-2 text-sm bg-transparent outline-none text-gray-200"
              />
              <button className="px-3 text-white cursor-pointer">🔎</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
