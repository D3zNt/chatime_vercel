import Image from "next/image";
import { ProductCarousel } from "../components/product-carousel";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className= "rounded bg-neutral-100 py-8 sm:py-12">
        <div className= "mx-auto max-w-2xl grid grid-cols-2 items-center justify-items-center px-4 sm:px-6 lg:max-w-7xl lg:px-9 ">
          <div className="max-w-md space-y-4">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Spare some time, have some Chatime!</h1>
            <p className="text-neutral-600">Enjoy all 67 unique flavours</p>
            <Button variant="outline" size="lg">Explore Menu</Button>
          </div>
          
          <ProductCarousel />
        </div>
      </section>

      <section className=" bg-[#1a0f24] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 items-center justify-items-center px-4 sm:px-6 lg:px-9 gap-12">
          
          <div className="max-w-md space-y-4 text-white scroll-mt-20" id="about">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">About Us</h2>
            <p className="text-white">
              Founded in Taiwan in 2005, Chatime has been providing millions of customers around the world with wide selections of freshly brewed tea...
            </p>
            <Button variant="outline" size="lg" className="text-black bg-white">Learn more</Button>
          </div>
          
          <div className="relative w-full max-w-md aspect-video">
            <iframe
              className="w-full h-full rounded-xl shadow-lg"
              src="https://www.youtube.com/embed/Dob1yHHAWKI?autoplay=1&mute=1&controls=0"
              title="YouTube video"
            />
            <div></div>
          </div>

          <div className="md:col-span-2 flex flex-col items-center text-center max-w-2xl space-y-4 mt-8">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-white">Why Chatime</h2>
            <p className="text-white">
              Our passion for creativity shines bright, and we're excited to pass on that spark to you!
            </p>
            <Button variant="outline" size="lg" className="text-black bg-white">Franchise</Button>
          </div>
          
        </div>
      </section>

      <section className="rounded bg-neutral-100 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 items-center justify-items-center px-4 sm:px-6 lg:px-9 gap-x-12 gap-y-8">
          <div className="max-w-md space-y-4 scroll-mt-20" id="franchise">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Franchise with us</h2>
            <p className="text-neutral-600">
              Join the Chatime family and bring the joy of our delicious tea to your community. With our proven business model, comprehensive training, and ongoing support, we make it easy for you to succeed. Whether you're an experienced entrepreneur or new to the industry, Chatime offers a rewarding opportunity to be part of a global brand that values quality, innovation, and customer satisfaction.
            </p>
            <Button variant="outline" size="lg">Apply</Button>
          </div>
          
          <div className="relative w-full max-w-2xl mx-auto aspect-video">
            <iframe
              className="w-full h-full rounded-xl shadow-lg"
              src="https://www.youtube.com/embed/BKJwpgh0pk8?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0"
              title="YouTube video"
            />
            <div className="absolute inset-0 bg-transparent pointer-events-none"></div>
          </div>

              <div className="max-w-md space-y-4">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Our commitment to sustainability</h2>
                <p className="text-neutral-600">
                  At Chatime, we are committed to sustainability and environmental responsibility. We strive to minimize our ecological footprint by implementing eco-friendly practices in our operations, sourcing sustainable ingredients, and promoting recycling and waste reduction. We believe in creating a better future for our planet while delivering delicious tea to our customers. Join us in our journey towards a greener and more sustainable world.
                </p>
              </div>
            </div>
      </section>

      <footer className="bg-[#1a0f24] text-white py-16 px-6 sm:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          <div className="lg:col-span-1">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-black italic tracking-tighter text-white">
                Chatime<span className="text-[#CBE896]">.</span>
              </h2>
              <p className="text-xs text-neutral-400 max-w-[150px]">
                Shaking up the tea world since 2005.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-neutral-500 font-bold text-sm uppercase tracking-widest">Our Tea</h3>
            <ul className="space-y-3 text-base">
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Milk Tea</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Fruit Tea</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Toppings</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Nutrition Info</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-neutral-500 font-bold text-sm uppercase tracking-widest">Company</h3>
            <ul className="space-y-3 text-base">
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Press Room</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-neutral-500 font-bold text-sm uppercase tracking-widest">Business</h3>
            <ul className="space-y-3 text-base">
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Franchise</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Office Catering</a></li>
              <li><a href="#" className="hover:text-[#CBE896] transition-colors">Partnerships</a></li>
            </ul>
          </div>

          <div className="flex space-x-4 lg:justify-end items-start">
            <div className="bg-[#2d1b3d] p-3 rounded-full hover:bg-[#CBE896] transition-all cursor-pointer group">
              <span className="sr-only">Instagram</span>
              <Link href="https://www.instagram.com/chatimeusa/">
              <img
                src="/instagram.svg"
                alt="instagram"
                className="w-5 h-5 transition-all group-hover:invert-100"
              />
              </Link>
            </div>

            <div className="bg-[#2d1b3d] p-3 rounded-full hover:bg-[#CBE896] transition-all cursor-pointer group">
              <span className="sr-only">TikTok</span>
              <Link href="https://www.tiktok.com/@chatimeusa">
              <img
                src="/tiktok.svg"
                alt="tiktok"
                className="w-5 h-5 transition-all group-hover:invert-100"
              />
              </Link>
            </div>

            <div className="bg-[#2d1b3d] p-3 rounded-full hover:bg-[#CBE896] transition-all cursor-pointer group">
              <span className="sr-only">LinkedIn</span>
              <Link href="https://www.linkedin.com/company/chatime/">
              <img
                src="/linkedin.svg"
                alt="linkedin"
                className="w-5 h-5 transition-all group-hover:invert-100"
              />
              </Link>
            </div>

            <div className="bg-[#2d1b3d] p-3 rounded-full hover:bg-[#CBE896] transition-all cursor-pointer group">
              <span className="sr-only">Facebook</span>
              <Link href="https://www.facebook.com/ChatimeUSA">
              <img
                src="/facebook.svg"
                alt="facebook"
                className="w-5 h-5 transition-all group-hover:invert-100"
              />
              </Link>
            </div>

          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 space-y-4 md:space-y-0">
            
            <div className="flex flex-wrap gap-6">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            </div>

            <div>
              <p>© 2026 Nic Global. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>

    </div>





);  
}
