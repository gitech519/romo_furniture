import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#2B2C2A] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="px-4 sm:px-6 lg:px-12 py-10 sm:py-16">
          <div className="max-w-3xl mx-auto">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-bold text-[#C75A28] block mb-2">
              LEGAL AND PRIVACY
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] font-bold">
              Privacy Policy
            </h1>

            <p className="text-xs sm:text-sm text-[#2B2C2A]/60 font-sans mt-3">
              Last updated: 19 December 2026
            </p>

            <div className="mt-8 space-y-6 text-xs sm:text-sm text-[#2B2C2A]/80 font-sans leading-relaxed">
              <p>
                ROMO Furnishers (&quot;ROMO&quot;, &quot;we&quot;, &quot;us&quot;) runs{" "}
                <Link
                  href="/"
                  className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                >
                  www.romofurnishers.com
                </Link>{" "}
                for wholesale sofa, curtain and upholstery fabric inquiries. This page explains what we collect, how we use it, and your choices.
              </p>

              <p>
                We sell fabrics only. No online cart, no customer accounts, no online payment. You contact us by WhatsApp, phone, email or the contact form.
              </p>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  Information you share
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Name or studio name, phone/WhatsApp number, city, fabric need, quantity and message (if you submit the form).</li>
                  <li>If you tap WhatsApp, the message opens on your device. It sends only when you press Send.</li>
                  <li>If you call or email, we receive the contact details and message you share.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  Information collected automatically
                </h2>
                <p className="mb-3">
                  Our hosting may collect basic technical data such as IP address, browser, device and pages visited to run and secure the website.
                </p>
                <p>
                  We do not collect card or payment details on this website. Please do not share bank or card details in the contact form or WhatsApp.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  How we use it
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Reply to inquiries and share rates, stock and product details.</li>
                  <li>Confirm orders, dispatch and delivery.</li>
                  <li>Keep basic business records and support.</li>
                  <li>Prevent spam/fraud and meet legal obligations where required.</li>
                </ul>
                <p className="mt-3">
                  We do not sell your personal information or send unsolicited marketing.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  When we share information
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>WhatsApp:</strong> only when you choose to message us on WhatsApp.</li>
                  <li><strong>Delivery partners:</strong> only details needed to deliver an order.</li>
                  <li><strong>Legal:</strong> if required by law or valid authority request.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  Data retention & security
                </h2>
                <p className="mb-3">
                  We keep your inquiry details only for as long as needed to reply, complete your order, or handle support.
                </p>
                <p>
                  We take reasonable steps to keep your information safe. No third-party analytics or tracking tools are integrated on this website.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  Your choices
                </h2>
                <p>
                  You can ask us to access, correct or delete your shared contact details (where we are not required to keep them). Email{" "}
                  <a
                    href="mailto:info@romofurnishers.com"
                    className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                  >
                    info@romofurnishers.com
                  </a>{" "}
                  or WhatsApp{" "}
                  <a
                    href="https://wa.me/923135288233"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                  >
                    0313 5288233
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  Third-party links & children
                </h2>
                <p>
                  Links to WhatsApp/Facebook/Instagram/TikTok follow their own policies. This website is for business buyers and adults, not children under 13.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
                  Contact
                </h2>
                <p className="mb-3">
                  For privacy questions, contact ROMO Furnishers:
                </p>
                <ul className="space-y-1.5">
                  <li>
                    Email:{" "}
                    <a
                      href="mailto:info@romofurnishers.com"
                      className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                    >
                      info@romofurnishers.com
                    </a>
                  </li>
                  <li>
                    Phone/WhatsApp:{" "}
                    <a
                      href="https://wa.me/923135288233"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                    >
                      0313 5288233
                    </a>
                  </li>
                  <li>
                    Showrooms: Lahore & Karachi (supply all over Pakistan)
                  </li>
                  <li>
                    Contact page:{" "}
                    <Link
                      href="/contact"
                      className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                    >
                      www.romofurnishers.com/contact
                    </Link>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
