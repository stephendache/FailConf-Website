import React, { useState } from "react";

const allImages = [
  "4919", "4921", "4922", "4923", "4924", "4925", "4926", "4927", "4928", "4929",
  "4930", "4931", "4932", "4933", "4934", "4935", "4936", "4937", "4939", "4940",
  "4941", "4942", "4943", "4944", "4945", "4946", "4947", "4948", "4949", "4950",
  "4951", "4952", "4953", "4955", "4956", "4957", "4958", "4959", "4960", "4961",
  "4962", "4963", "4964", "4965", "4966", "4967", "4968", "4969", "4970", "4971",
  "4973", "4985", "4986", "4987", "4988", "4989", "4990", "4991", "4992", "4993",
  "4994", "4995", "4996", "4997", "4998", "4999", "5004", "5005", "5006", "5007",
  "5008", "5009", "5029", "5030", "5031", "5032", "5033", "5034", "5035", "5036",
  "5037", "5038", "5039", "5040", "5041", "5042", "5043", "5044", "5045", "5046",
  "5051", "5052", "5053", "5054", "5055", "5056", "5066", "5073", "5074", "5078",
  "5085", "5086", "5087", "5088", "5089", "5090", "5093", "5094", "5095", "5096",
  "5097", "5098", "5099", "5100", "5101", "5102", "5103", "5104", "5108", "5109",
  "5110", "5111", "5112", "5113", "5114", "5115", "5116", "5121", "5128", "5129",
  "5130"
].map(id => `/public/gallery/IMG_${id}.jpg`);

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState(12);

  const showMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, allImages.length));
  };

  return (
    <div className="bento-card p-8 md:p-12 bg-card border-[3px] border-text-main shadow-[8px_8px_0_0_#000000] dark:shadow-[8px_8px_0_0_#ffffff]">
      <h2 className="font-display text-4xl md:text-5xl uppercase font-black mb-8 text-text-main tracking-tight">
        Abuja Gallery
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allImages.slice(0, visibleCount).map((img, i) => (
          <div
            key={i}
            className="aspect-square rounded-none overflow-hidden border-[3px] border-text-main group bg-bg shadow-[4px_4px_0_0_#E50C0A]"
          >
            <img
              src={img}
              alt={`Past event highlight ${i + 1}`}
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {visibleCount < allImages.length && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={showMore}
            className="bg-accent text-white px-8 py-3 font-sans font-black uppercase tracking-widest hover:bg-black transition-colors border-2 border-transparent hover:border-text-main"
          >
            Load More Photos
          </button>
        </div>
      )}
    </div>
  );
}
