import Link from "next/link";

export default function PrivacyPolicyContent() {
  return (
    <>
      <p>
        ROMO Furnishers (&quot;ROMO&quot;, &quot;we&quot;, &quot;us&quot; or
        &quot;our&quot;) operates{" "}
        <Link
          href="/"
          className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
        >
          www.romofurnishers.com
        </Link>
        , a wholesale fabric website for sofa upholstery fabric, curtain fabric
        and cushion fabric. We sell fabric only — there is no shopping cart,
        customer account or online payment on this website.
      </p>

      <section>
        <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
          How we use your details
        </h2>
        <p>
          When you contact us by WhatsApp, phone, email or our contact form, we
          use the details you share (such as your name, phone or WhatsApp
          number, city and fabric requirement) only to respond to your inquiry,
          share wholesale rates, stock and delivery details, and follow up on
          your order. We do not sell or rent your details, and we do not use
          advertising cookies or tracking pixels on this website.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
          WhatsApp and other links
        </h2>
        <p>
          Tapping a WhatsApp button on this website opens WhatsApp with a ready
          message. It is not sent until you press Send. WhatsApp and our social
          media pages follow their own privacy policies.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
          Your choices
        </h2>
        <p>
          You can ask us anytime to correct or delete the details you shared by
          emailing{" "}
          <a
            href="mailto:info@romofurnishers.com"
            className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
          >
            info@romofurnishers.com
          </a>{" "}
          or messaging us on WhatsApp at{" "}
          <a
            href="https://wa.me/923135288233"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
          >
            0313 5288233
          </a>
          . We may update this policy from time to time; the latest version will
          always be on this page.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2">
          Contact us
        </h2>
        <p className="mb-3">
          If you have any question about this Privacy Policy, please contact
          ROMO Furnishers:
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
            Phone and WhatsApp:{" "}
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
            Contact page:{" "}
            <Link
              href="/contact"
              className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
            >
              www.romofurnishers.com/contact
            </Link>
          </li>
          <li>Locations: Lahore and Karachi, Pakistan</li>
        </ul>
      </section>
    </>
  );
}
