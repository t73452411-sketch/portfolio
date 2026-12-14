import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES, SkillItem } from '../data/skills';
import { useSound } from '../context/SoundContext';

export const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILL_CATEGORIES[0].items[0]);
  const { playTick } = useSound();

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategoryId) || SKILL_CATEGORIES[0];

  const handleCategoryChange = (catId: string) => {
    playTick();
    setActiveCategoryId(catId);
    const cat = SKILL_CATEGORIES.find((c) => c.id === catId);
    if (cat && cat.items[0]) {
      setSelectedSkill(cat.items[0]);
    }
  };

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 bg-[#10131B]/45 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
              05 // CAPABILITIES &amp; PIPELINE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
              MY CREATIVE ARSENAL
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8B909C] sm:text-base">
              Interactive matrix of disciplines, engines, tools, and technical languages—organized
              by practical game-production application rather than arbitrary percentage bars.
            </p>
          </div>
          <span className="font-mono text-xs tracking-[0.16em] text-[#8B909C]">
            EDITABLE VIA DATA/SKILLS.TS
          </span>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D] ${
                  isActive
                    ? 'border-[#A6FF4D] bg-[#08090D]'
                    : 'border-white/12 bg-[#08090D]/55 hover:border-white/30'
                }`}
              >
                <p
                  className={`font-mono text-[10px] tracking-[0.18em] ${
                    isActive ? 'text-[#A6FF4D]' : 'text-[#8B909C]'
                  }`}
                >
                  {category.code}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#F4F4F4]">
                  {category.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#8B909C]">
                  {category.items.length} NODES
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Matrix & Orbital Visualizer */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Skill Grid */}
          <div className="space-y-4 lg:col-span-7">
            <p className="text-sm leading-relaxed text-[#8B909C]">{activeCategory.description}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeCategory.items.map((item) => {
                const isSelected = selectedSkill.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSelectedSkill(item);
                    }}
                    className={`group flex flex-col justify-between border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6FF4D] ${
                      isSelected
                        ? 'border-[#A6FF4D] bg-[#08090D]'
                        : 'border-white/12 bg-[#08090D]/65 hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#6B7CFF]">
                        {item.tag}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? 'bg-[#A6FF4D]' : 'bg-white/20 group-hover:bg-white/50'
                        }`}
                      />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#F4F4F4]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8B909C]">{item.focus}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Node Inspector Visualizer */}
          <div className="lg:col-span-5">
            <div className="hud-frame flex h-full flex-col justify-between bg-[#08090D] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#A6FF4D]">
                    ACTIVE NODE TELEMETRY
                  </span>
                  <span className="font-mono text-[10px] text-[#8B909C]">
                    {activeCategory.title}
                  </span>
                </div>

                {/* Animated Orbital SVG Topology */}
                <div className="my-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 200"
                    className="h-44 w-full max-w-[280px]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="130"
                      cy="100"
                      r="74"
                      fill="none"
                      stroke="rgba(107,124,255,0.28)"
                      strokeDasharray="6 4"
                    />
                    <circle
                      cx="130"
                      cy="100"
                      r="46"
                      fill="none"
                      stroke="rgba(166,255,77,0.45)"
                    />
                    {activeCategory.items.map((node, i) => {
                      const angle = (i / activeCategory.items.length) * Math.PI * 2 - Math.PI / 2;
                      const nx = 130 + Math.cos(angle) * 74;
                      const ny = 100 + Math.sin(angle) * 74;
                      const active = node.id === selectedSkill.id;
                      return (
                        <g key={node.id}>
                          <line
                            x1="130"
                            y1="100"
                            x2={nx}
                            y2={ny}
                            stroke={active ? '#A6FF4D' : 'rgba(255,255,255,0.12)'}
                            strokeWidth={active ? 2 : 1}
                          />
                          <circle
                            cx={nx}
                            cy={ny}
                            r={active ? 7 : 4}
                            fill={active ? '#A6FF4D' : '#6B7CFF'}
                          />
                        </g>
                      );
                    })}
                    <circle cx="130" cy="100" r="14" fill="#10131B" stroke="#A6FF4D" strokeWidth="2" />
                    <circle cx="130" cy="100" r="5" fill="#A6FF4D" />
                  </svg>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 border-t border-white/10 pt-5"
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#6B7CFF]">
                      {selectedSkill.tag}
                    </p>
                    <h4 className="mt-1 font-display text-2xl font-bold text-[#F4F4F4]">
                      {selectedSkill.name}
                    </h4>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#8B909C]">
                      APPLICATION FOCUS
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#F4F4F4]/90">
                      {selectedSkill.focus}
                    </p>
                  </div>

                  <div className="border border-white/10 bg-[#10131B] p-3.5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#A6FF4D]">
                      TYPICAL DELIVERABLE
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F4F4F4]">
                      {selectedSkill.deliverable}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
