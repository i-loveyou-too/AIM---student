import Link from "next/link";

type WeakTopicChipsProps = {
  topics: string[];
};

export function WeakTopicChips({ topics }: WeakTopicChipsProps) {
  return (
    <section>
      <h2 className="px-1 text-[18px] font-extrabold tracking-[-0.04em] text-[#171717]">
        {"\uC9D1\uC911 \uBCF5\uC2B5\uC774 \uD544\uC694\uD574\uC694"}
      </h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {topics.map((topic, index) => (
          <Link
            key={topic}
            href="/reports"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-[15px] font-semibold tracking-[-0.02em] text-[#202020] shadow-[0_10px_22px_rgba(17,24,39,0.05)]"
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                index === 0 ? "bg-[#ff5b63]" : index === 1 ? "bg-[#ff7b88]" : "bg-[#ffd84d]"
              }`}
            />
            {topic}
          </Link>
        ))}
      </div>
    </section>
  );
}
