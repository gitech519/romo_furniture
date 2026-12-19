import Link from "next/link";

type Props = {
  headingLevel?: "h2" | "h3";
};

export default function PrivacyPolicyContent({ headingLevel = "h2" }: Props) {
  const Heading = headingLevel;
  const headingClass =
    headingLevel === "h2"
      ? "font-serif text-xl sm:text-2xl text-[#2B2C2A] mb-2"
      : "font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2";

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
        and cushion fabric. This page explains in simple words how we handle
        the details you share with us when you contact us.
      </p>

      <p>
        ROMO Furnishers sells fabric only. Our website does not have a shopping
        cart, customer accounts or online payment. Buyers reach us through
        WhatsApp, phone, email or the quote form on our contact page.
      </p>

      <section>
        <Heading className={headingClass}>
          What information you share
        </Heading>
        <p>
          When you fill in our contact form or message us, you may share your
          name or studio name, phone and WhatsApp number, city, fabric interest
          and your message. We only receive the details you choose to send.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>
          How we use your information
        </Heading>
        <p className="mb-3">
          We use the details you share only to respond to your inquiry, share
          wholesale rates and stock availability, arrange dispatch and follow
          up on your order. We do not sell or rent your details, and we do not
          send unwanted marketing messages.
        </p>
        <p>
          We do not use advertising cookies or third-party tracking pixels on
          this website.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>
          WhatsApp and other links
        </Heading>
        <p>
          When you tap a WhatsApp button on this website, your device opens
          WhatsApp with a ready message. The message is not sent automatically
          — you decide whether to press Send. WhatsApp and our social media
          pages (Facebook, Instagram and TikTok) are run by other companies and
          follow their own privacy policies.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>Your choices</Heading>
        <p className="mb-3">
          You can ask us anytime to correct or delete the contact details you
          shared with us. We keep inquiry and order records only as long as
          needed to serve you and maintain normal business records.
        </p>
        <p>
          To make a request, email{" "}
          <a
            href="mailto:info@romofurnishers.com"
            className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
          >
            info@romofurnishers.com
          </a>{" "}
          or message us on WhatsApp at{" "}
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
        <Heading className={headingClass}>Changes to this policy</Heading>
        <p>
          We may update this Privacy Policy from time to time. When we do, we
          will post the updated version on this page with a new &quot;Last
          updated&quot; date.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>Contact us</Heading>
        <p className="mb-3">
          ROMO Furnishers is a wholesale furnishing fabric supplier serving
          business buyers in Lahore, Karachi and across Pakistan. If you have
          any question about this Privacy Policy, please contact us:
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
        </ul>
      </section>
    </>
  );
}
