const stats = [
  { value: "5", label: "Outdoor Media Formats" },
  { value: "2", label: "Decades of Experience" },
  { value: "70+", label: "Owned Billboards" },
];

export default function StatsStrip() {
  return (
    <section className="px-6 md:px-8 py-16 bg-ink-900/40 border-y border-white/5">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-6 text-center">
            <p className="text-3xl font-extrabold text-ink-950">{s.value}</p>
            <p className="text-gray-500 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}