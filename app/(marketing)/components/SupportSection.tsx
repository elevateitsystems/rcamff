import { Button } from "@/app/components/Button";
import { SupportCard } from "./SupportCard";
import { contactSupportHref, documintCommunityHref } from "@/app/lib/navigation";

export function SupportSection() {
  return (
    <section className="mt-20 sm:mt-24">
      <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        Get Involved &amp; Get Support
      </h2>
      <p className="mt-2 text-white/50">
        Whether you need assistance or want to connect, we&apos;re here for you.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <SupportCard
          title="Can't find the answers you need?"
          description="Send a message to support and get a response in 1-2 business days."
          action={
            <Button href={contactSupportHref} fullWidth className="sm:w-auto">
              Contact Support
            </Button>
          }
        />
        <SupportCard
          title="Join the Documint community!"
          description="The community is a welcoming, helpful group of people ready to share their knowledge and talk about all things Documint."
          action={
            <Button
              href={documintCommunityHref}
              showArrow
              fullWidth
              className="sm:w-auto"
            >
              Documint Community
            </Button>
          }
        />
      </div>
    </section>
  );
}
