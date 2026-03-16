import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Tea } from "../backend.d";
import { useGetAllTeas } from "../hooks/useQueries";

const teaImageMap: Record<string, string> = {
  // Backend names
  "Darjeeling First Flush": "/assets/generated/tea-darjeeling.dim_400x300.jpg",
  "Silver Needle White Tea": "/assets/generated/tea-white.dim_400x300.jpg",
  "Masala Chai Blend": "/assets/generated/tea-masala-chai.dim_400x300.jpg",
  "Green Tea": "/assets/generated/tea-green.dim_400x300.jpg",
  // Fallback names
  Darjeeling: "/assets/generated/tea-darjeeling.dim_400x300.jpg",
  "White Tea": "/assets/generated/tea-white.dim_400x300.jpg",
  "Masala Chai": "/assets/generated/tea-masala-chai.dim_400x300.jpg",
};

const teaExtraImages: Record<string, string[]> = {
  "Assam CTC": [
    "/assets/uploads/Screenshot_20260312-202143-display-0.png-1-2.png",
    "/assets/uploads/9h8HLGtzqIy6qP8eqYX4vh-1-1.png",
  ],
  "Black Diamond": [
    "/assets/generated/black-diamond-leaves.dim_400x300.jpg",
    "/assets/uploads/apM3nW2Amsv8BonHwrYOCx-1.png",
  ],
  "Masala Chai Blend": [
    "/assets/generated/tea-masala-chai.dim_400x300.jpg",
    "/assets/uploads/b6K_urr1ec09q3xnLLBku1-1.png",
  ],
  "Masala Chai": [
    "/assets/generated/tea-masala-chai.dim_400x300.jpg",
    "/assets/uploads/b6K_urr1ec09q3xnLLBku1-1.png",
  ],
  "Elaichi Adrak Masala Chai": [
    "/assets/uploads/unnamed-2--1.jpg",
    "/assets/uploads/unnamed-1--2.jpg",
  ],
  "Kesar Elaichi Masala Chai": ["/assets/uploads/unnamed-2-1-1.jpg"],
};

// Primary price lookup by tea name
const teaPriceMap: Record<string, string> = {
  "Assam CTC": "₹440/kg",
  "Green Tea": "₹1000/kg",
  "Silver Needle White Tea": "₹7000/kg",
  "Masala Chai Blend": "₹560/kg",
  "Darjeeling First Flush": "₹1500-₹2000/kg",
  "White Tea": "₹7000/kg",
  "Masala Chai": "₹560/kg",
  Darjeeling: "₹1500-₹2000/kg",
  "Black Diamond": "₹150/200g",
  "Kesar Elaichi Masala Chai": "₹300/200g",
  "Elaichi Adrak Masala Chai": "₹220/200g",
};

// Fallback price lookup by tea ID (matches both backend and fallback IDs)
const teaPriceById: Record<number, string> = {
  1: "₹440/kg",
  2: "₹1500-₹2000/kg",
  3: "₹1000/kg",
  4: "₹7000/kg",
  5: "₹560/kg",
  6: "₹150/200g",
  7: "₹300/200g",
  8: "₹220/200g",
};

const premiumTeas = new Set([
  "Black Diamond",
  "Silver Needle White Tea",
  "White Tea",
]);

const fallbackTeas: Tea[] = [
  {
    id: 1n,
    name: "Assam CTC",
    description:
      "Bold, malty, and full-bodied — our Assam CTC is the heartbeat of the Indian morning. Sourced from the Brahmaputra valley's finest estates.",
    imageUrl: "",
    category: "Black Tea",
  },
  {
    id: 2n,
    name: "Darjeeling First Flush",
    description:
      "The champagne of teas. Hand-plucked first flush leaves from misty Himalayan gardens, delivering a delicate muscatel character.",
    imageUrl: "",
    category: "First Flush",
  },
  {
    id: 3n,
    name: "Green Tea",
    description:
      "Clean, grassy, and refreshing. Our green teas are shade-grown in the Nilgiri hills and processed within hours of plucking.",
    imageUrl: "",
    category: "Green Tea",
  },
  {
    id: 4n,
    name: "Silver Needle White Tea",
    description:
      "The rarest of our collection. Silver needle buds hand-harvested at dawn, minimally processed to preserve their natural sweetness.",
    imageUrl: "",
    category: "White Tea",
  },
  {
    id: 5n,
    name: "Masala Chai Blend",
    description:
      "Our grandfather's secret blend. Robust Assam tea married with hand-ground cardamom, cinnamon, ginger, and black pepper.",
    imageUrl: "",
    category: "Spiced Blend",
  },
  {
    id: 6n,
    name: "Black Diamond",
    description:
      "Our most powerful brew. A premium Assam CTC handpicked from high-altitude hills, delivering an intense, bold strength unlike any other. For those who demand the extraordinary.",
    imageUrl: "",
    category: "Premium Black Tea",
  },
  {
    id: 7n,
    name: "Kesar Elaichi Masala Chai",
    description:
      "A royal blend of saffron and cardamom infused with our signature masala chai base. Rich, aromatic, and deeply warming — a cup fit for royalty.",
    imageUrl: "",
    category: "Spiced Blend",
  },
  {
    id: 8n,
    name: "Elaichi Adrak Masala Chai",
    description:
      "The classic comfort of cardamom and fresh ginger in every sip. A zesty, spiced blend that awakens the senses and soothes the soul.",
    imageUrl: "",
    category: "Spiced Blend",
  },
];

function TeaCard({ tea, index }: { tea: Tea; index: number }) {
  const singleImg = teaImageMap[tea.name] || tea.imageUrl || "";
  const extraImgs = teaExtraImages[tea.name];
  const allImages = extraImgs ? extraImgs : singleImg ? [singleImg] : [];
  const [activeIdx, setActiveIdx] = useState(0);
  // Use name-based lookup first, fall back to ID-based lookup
  const price = teaPriceMap[tea.name] || teaPriceById[Number(tea.id)] || "";
  const isPremium = premiumTeas.has(tea.name);

  // Auto-slideshow: advance every 3s when there are multiple images
  useEffect(() => {
    if (allImages.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % allImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [allImages.length]);

  const handleBuyNow = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      data-ocid={`teas.item.${index + 1}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col overflow-hidden border transition-all duration-300"
      style={{
        background: "oklch(0.99 0.006 78)",
        borderColor: isPremium
          ? "oklch(0.54 0.13 72 / 0.7)"
          : "oklch(0.84 0.022 74 / 0.6)",
        boxShadow: isPremium
          ? "0 4px 24px oklch(0.54 0.13 72 / 0.18)"
          : "0 2px 12px oklch(0.54 0.13 72 / 0.08)",
      }}
    >
      {allImages.length > 0 && (
        <div className="relative h-56 overflow-hidden">
          {allImages.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${tea.name} ${i + 1}`}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out group-hover:scale-105"
              style={{
                opacity: i === activeIdx ? 1 : 0,
                transition: "opacity 0.8s ease-in-out, transform 0.4s ease",
              }}
            />
          ))}
          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(to top, oklch(0.99 0.006 78 / 0.4) 0%, transparent 50%)",
            }}
          />
          {isPremium && (
            <div
              className="absolute top-3 right-3 z-20 px-2 py-1 text-[10px] font-bold uppercase tracking-widest"
              style={{
                background: "oklch(0.54 0.13 72)",
                color: "oklch(0.98 0.006 78)",
              }}
            >
              Premium
            </div>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span
          className="mb-3 self-start px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.2em]"
          style={{
            color: "oklch(0.98 0.006 78)",
            background: "oklch(0.54 0.13 72)",
          }}
        >
          {tea.category}
        </span>
        <h3
          className="font-display mb-3 text-xl font-semibold"
          style={{ color: "inherit" }}
        >
          {tea.name}
        </h3>
        <p
          className="font-body text-sm leading-relaxed"
          style={{ color: "oklch(0.4 0.012 78 / 0.65)" }}
        >
          {tea.description}
        </p>
        <div
          className="mt-4 pt-4"
          style={{
            borderTop: "1px solid oklch(0.84 0.022 74 / 0.5)",
          }}
        >
          <span
            className="font-display text-lg font-bold"
            style={{ color: "oklch(0.54 0.13 72)" }}
          >
            {price}
          </span>
        </div>
        <button
          type="button"
          data-ocid={`teas.buy_now.button.${index + 1}`}
          onClick={handleBuyNow}
          className="mt-3 w-full py-3 font-body text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:opacity-90"
          style={{
            background: "oklch(0.54 0.13 72)",
            color: "oklch(0.98 0.006 78)",
          }}
        >
          Buy Now
        </button>
      </div>
    </motion.div>
  );
}

function TeaCardSkeleton({ index }: { index: number }) {
  return (
    <div
      data-ocid={index === 0 ? "teas.loading_state" : undefined}
      className="flex flex-col overflow-hidden border"
      style={{
        background: "oklch(0.99 0.006 78)",
        borderColor: "oklch(0.84 0.022 74 / 0.6)",
      }}
    >
      <Skeleton
        className="h-56 w-full"
        style={{ background: "oklch(0.92 0.02 74)" }}
      />
      <div className="space-y-3 p-6">
        <Skeleton
          className="h-5 w-20"
          style={{ background: "oklch(0.92 0.02 74)" }}
        />
        <Skeleton
          className="h-6 w-32"
          style={{ background: "oklch(0.92 0.02 74)" }}
        />
        <Skeleton
          className="h-4 w-full"
          style={{ background: "oklch(0.92 0.02 74)" }}
        />
        <Skeleton
          className="h-4 w-3/4"
          style={{ background: "oklch(0.92 0.02 74)" }}
        />
      </div>
    </div>
  );
}

export function TeasSection() {
  const { data: teas, isLoading } = useGetAllTeas();

  const baseTeas = teas && teas.length > 0 ? teas : fallbackTeas;
  const blackDiamond = fallbackTeas.find((t) => t.name === "Black Diamond");
  const hasBlackDiamond = baseTeas.some((t) => t.name === "Black Diamond");
  const withBlackDiamond =
    hasBlackDiamond || !blackDiamond ? baseTeas : [...baseTeas, blackDiamond];

  // Always ensure new chai variants are present
  const kesarChai = fallbackTeas.find(
    (t) => t.name === "Kesar Elaichi Masala Chai",
  )!;
  const adrakChai = fallbackTeas.find(
    (t) => t.name === "Elaichi Adrak Masala Chai",
  )!;
  const hasKesar = withBlackDiamond.some(
    (t) => t.name === "Kesar Elaichi Masala Chai",
  );
  const hasAdrak = withBlackDiamond.some(
    (t) => t.name === "Elaichi Adrak Masala Chai",
  );
  const displayTeas = [
    ...withBlackDiamond,
    ...(hasKesar ? [] : [kesarChai]),
    ...(hasAdrak ? [] : [adrakChai]),
  ];

  return (
    <section
      id="teas"
      data-ocid="teas.section"
      className="section-dark py-24 px-6"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-body mb-4 text-xs font-semibold uppercase tracking-[0.3em] tea-gold">
            Curated Collection
          </p>
          <h2 className="font-display mb-6 text-4xl font-bold text-foreground md:text-5xl">
            Our Tea Collection
          </h2>
          <div
            className="mx-auto mb-6 h-px w-16"
            style={{ background: "oklch(0.54 0.13 72)" }}
          />
          <p className="font-body mx-auto max-w-2xl text-base font-light leading-relaxed text-foreground/65">
            Each variety sourced with care, stored with precision, and delivered
            with love — straight from India's finest gardens to your cup.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 8 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
              <TeaCardSkeleton key={i} index={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {displayTeas.map((tea, i) => (
              <TeaCard key={Number(tea.id)} tea={tea} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
