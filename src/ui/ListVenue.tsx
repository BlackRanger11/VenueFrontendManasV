import Navbar from "./navbar";
import OnboardingForm from "@/components/ui/multistep-form";

const ListVenue = () => {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <main className="px-6 pb-16 pt-28 md:px-10">
        <section className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
            List A Venue
          </p>
          <h1 className="text-4xl font-display text-brand-ink md:text-5xl">
            Create your venue profile
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-gray-600 md:text-base">
            Fill this multi-step form and we will use it for your venue listing setup.
          </p>
        </section>
        <OnboardingForm />
      </main>
    </div>
  );
};

export default ListVenue;
