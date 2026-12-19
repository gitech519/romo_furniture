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
        , a business to business wholesale fabric website for sofa upholstery
        fabric, curtain fabric and cushion fabric. This Privacy Policy explains
        what information we receive when you use this website or contact us, how
        we use that information, and the choices you have.
      </p>

      <p>
        ROMO Furnishers sells fabric only. Our website does not have a shopping
        cart, customer accounts or online payment system. Buyers contact us by
        WhatsApp, phone, email or the quote form on our contact page, and our
        team shares wholesale rates, stock details and delivery information
        directly with business buyers.
      </p>

      <section>
        <Heading className={headingClass}>
          Information you choose to share
        </Heading>
        <p className="mb-3">
          When you submit our contact form or send us an inquiry, you may share
          your name or studio name, phone and WhatsApp number, city, fabric
          interest, required meterage or quantity, and any message you write. We
          only receive the details you decide to provide.
        </p>
        <p className="mb-3">
          When you tap a WhatsApp button on this website, your device opens
          WhatsApp with a pre-filled message. The message is not sent
          automatically. You decide whether to send it. If you press Send in
          WhatsApp, we receive your WhatsApp number, profile name and the
          message you sent.
        </p>
        <p>
          If you call us or send an email, we receive your phone number or email
          address and the details you include in that conversation.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>
          Information collected automatically
        </Heading>
        <p className="mb-3">
          Like most websites, our hosting provider may process standard
          technical information such as your IP address, browser type, device
          type, pages visited, referring page and timestamps. This information
          helps us deliver the website, keep it secure, prevent abuse and
          understand basic performance.
        </p>
        <p>
          This website does not use its own advertising cookies, advertising
          pixels or third-party analytics trackers. We do not collect payment
          card details on this website, and we do not ask you to send bank or
          card details through the contact form.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>How we use your information</Heading>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            To respond to your inquiry and share wholesale rates, stock
            availability and product details.
          </li>
          <li>
            To confirm orders, arrange dispatch and coordinate delivery with you
            or your business.
          </li>
          <li>
            To keep business records such as inquiries, quotes and orders for
            follow up and after sales support.
          </li>
          <li>
            To protect our website and business against fraud, spam and misuse.
          </li>
          <li>
            To meet legal, tax or accounting obligations where applicable.
          </li>
        </ul>
        <p className="mt-3">
          We do not use your contact details for unsolicited marketing messages,
          and we do not sell, rent or trade personal information to third
          parties.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>
          When information may be shared
        </Heading>
        <p className="mb-3">
          We share information only as needed to run our business and serve
          your inquiry:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>WhatsApp and Meta:</strong> when you choose to contact us on
            WhatsApp, your message is handled through WhatsApp&apos;s platform
            under WhatsApp&apos;s own privacy policy and terms.
          </li>
          <li>
            <strong>Service providers:</strong> website hosting, email and IT
            providers that help us operate this website and communicate with
            buyers.
          </li>
          <li>
            <strong>Delivery partners:</strong> courier or freight companies
            when they need your name, phone number and address to deliver an
            order.
          </li>
          <li>
            <strong>Legal requirements:</strong> where we are required to share
            information by law, court order or a valid request from a public
            authority.
          </li>
        </ul>
      </section>

      <section>
        <Heading className={headingClass}>How long we keep information</Heading>
        <p>
          We keep inquiry and order information for as long as needed to respond
          to your request, complete your order, maintain business records,
          resolve disputes and meet legal obligations. When information is no
          longer needed for these purposes, we delete it or stop using it.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>
          How we protect information
        </Heading>
        <p>
          We use reasonable technical and organisational measures to protect the
          information shared with us. No method of transmission over the
          internet or electronic storage is completely secure, so please share
          only the information needed for your fabric inquiry and avoid sending
          sensitive financial details such as card numbers, passwords or bank
          credentials through the contact form or WhatsApp.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>
          Your choices and rights
        </Heading>
        <p className="mb-3">
          You can contact us at any time to ask for a copy of the contact details
          you shared, request a correction, or ask us to delete information that
          we do not need to keep for legal or business record purposes. You can
          also withdraw consent for future messages. We may need to verify your
          identity before acting on a request.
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
        <Heading className={headingClass}>Third party links</Heading>
        <p>
          Our website links to WhatsApp and our social media pages on Facebook,
          Instagram and TikTok. These services are operated by other companies
          and have their own privacy policies. We are not responsible for how
          they collect or use information. We encourage you to review their
          policies before using those services.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>Children&apos;s privacy</Heading>
        <p>
          This website is intended for businesses, fabric buyers and adults. It
          is not directed at children under 13 years of age, and we do not
          knowingly collect personal information from children.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>Changes to this policy</Heading>
        <p>
          We may update this Privacy Policy from time to time to reflect changes
          in our website, services or legal requirements. When we make changes,
          we will post the updated policy on this page with a new &quot;Last
          updated&quot; date.
        </p>
      </section>

      <section>
        <Heading className={headingClass}>Contact us</Heading>
        <p className="mb-3">
          ROMO Furnishers is a wholesale furnishing fabric supplier serving
          business buyers in Lahore, Karachi and across Pakistan. If you have
          any question about this Privacy Policy or how your information is
          handled, please contact us:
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
