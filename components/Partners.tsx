export default function Partners() {
  const partners = ["Sage", "QuickBooks", "Draftworx", "GRA", "RGD"];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-gray-400 mb-8">
          Trusted by & Integrated with
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
          {partners.map((partner) => (
            <span key={partner} className="text-2xl font-bold text-gray-800">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
