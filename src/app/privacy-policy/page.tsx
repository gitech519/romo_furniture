import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";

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
              Last updated: 20 December 2026
            </p>

            <div className="mt-8 space-y-6 text-xs sm:text-sm text-[#2B2C2A]/80 font-sans leading-relaxed">
              <PrivacyPolicyContent />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
