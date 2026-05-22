import { motion } from "framer-motion";

export default function FacebookBanner() {
  return (
    <section className="py-24 px-6 bg-white relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="relative max-w-[940px] mx-auto">
          <div
            className="relative w-full overflow-hidden rounded-xl"
            style={{ aspectRatio: "940/1000" }}
          >
            <div className="absolute inset-0 bg-[#f5f4f0]" />

            {/* Background grid lines */}
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  transparent,
                  transparent 39px,
                  #e0deda 39px,
                  #e0deda 40px
                )`,
              }}
            />

            {/* Cards container */}
            <div className="relative h-full p-[22px_36px_16px] flex flex-col">
              {/* Logo */}
              <div className="flex flex-col items-center gap-1 mb-3.5">
                <div className="flex items-center gap-1.75">
                  <span className="text-[38px] font-black text-black tracking-[-1px] leading-none">
                    URICE
                  </span>
                  <div className="flex flex-col items-end gap-0.5 mt-0.5">
                    <div className="w-3 h-3 bg-[#6144A2] rounded-full" />
                    <div className="w-3 h-3 bg-[#6144A2] rounded-sm" />
                  </div>
                </div>
                <span className="text-[13px] font-normal text-[#555] tracking-[3px] uppercase">
                  Technologies
                </span>
              </div>

              {/* Title */}
              <div className="text-center mb-4.5">
                <h3 className="text-[25px] font-extrabold text-black leading-tight tracking-[-0.3px]">
                  5 Pillars of a Web Design That{" "}
                  <span className="text-[#6144A2]">ACTUALLY</span> Converts
                </h3>
                <p className="text-[12px] text-[#888] mt-1.5 font-normal italic">
                  Turn casual visitors into loyal customers
                </p>
              </div>

              {/* Cards */}
              <div className="relative flex-1 mb-1.5">
                {/* SVG connecting lines */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 940 620"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path
                    d="M 210 100 Q 350 150, 550 230"
                    fill="none"
                    stroke="#b8b5ad"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.5"
                  />
                  <path
                    d="M 550 240 Q 400 290, 240 365"
                    fill="none"
                    stroke="#b8b5ad"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.5"
                  />
                  <path
                    d="M 240 375 Q 400 420, 620 495"
                    fill="none"
                    stroke="#b8b5ad"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.5"
                  />
                  <path
                    d="M 620 505 Q 450 555, 270 610"
                    fill="none"
                    stroke="#b8b5ad"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.5"
                  />
                </svg>

                {/* Card 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -30, rotate: -4.5 }}
                  whileInView={{ opacity: 1, x: 0, rotate: -4.5 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ delay: 0.1 }}
                  className="absolute top-[6px] left-[24px] w-[255px] bg-white rounded-xl p-[16px_18px_14px] shadow-[0_4px_20px_rgba(0,0,0,0.06),0_8px_40px_rgba(0,0,0,0.04)] z-10 cursor-pointer"
                  style={{ rotate: -4.5 }}
                >
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 z-20">
                    <div
                      className="w-5 h-3.25 rounded-full relative"
                      style={{
                        background: "linear-gradient(145deg, #8b6fc0, #6144A2)",
                        boxShadow: "0 2px 6px rgba(97,68,162,0.5)",
                      }}
                    >
                      <div
                        className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-[3.5px] h-[9px] rounded-b"
                        style={{ background: "#4e3588" }}
                      />
                    </div>
                  </div>
                  <div className="rounded-lg p-[12px_14px] bg-[#f3f0fa]">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-[20px] leading-none">📱</span>
                      <span className="text-[18px] font-extrabold text-[#6144A2] opacity-60">
                        01
                      </span>
                      <span className="text-[14px] font-bold text-black leading-tight">
                        Mobile-First Design
                      </span>
                    </div>
                    <p className="text-[10.5px] leading-[1.55] text-[#555] font-normal">
                      Over 60% of web traffic comes from mobile devices. Your site
                      must look and function flawlessly on a smartphone before even
                      thinking about desktop.
                    </p>
                  </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                  initial={{ opacity: 0, x: 30, rotate: 3.5 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 3.5 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ delay: 0.2 }}
                  className="absolute top-[155px] right-[20px] w-[255px] bg-white rounded-xl p-[16px_18px_14px] shadow-[0_4px_20px_rgba(0,0,0,0.06),0_8px_40px_rgba(0,0,0,0.04)] z-10 cursor-pointer"
                  style={{ rotate: 3.5 }}
                >
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 z-20">
                    <div
                      className="w-5 h-3.25 rounded-full relative"
                      style={{
                        background: "linear-gradient(145deg, #b0c8da, #9ABACF)",
                        boxShadow: "0 2px 6px rgba(154,186,207,0.5)",
                      }}
                    >
                      <div
                        className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-[3.5px] h-[9px] rounded-b"
                        style={{ background: "#7da4c0" }}
                      />
                    </div>
                  </div>
                  <div className="rounded-lg p-[12px_14px] bg-[#f0f5f9]">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-[20px] leading-none">⚡</span>
                      <span className="text-[18px] font-extrabold text-[#7a9bc0] opacity-60">
                        02
                      </span>
                      <span className="text-[14px] font-bold text-black leading-tight">
                        Ultra-Fast Loading Speed
                      </span>
                    </div>
                    <p className="text-[10.5px] leading-[1.55] text-[#555] font-normal">
                      Every second counts — if your page takes longer than 3
                      seconds to load, most users will bounce. Less visual bloat,
                      more efficiency.
                    </p>
                  </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div
                  initial={{ opacity: 0, x: -30, rotate: 2 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 2 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ delay: 0.3 }}
                  className="absolute top-[285px] left-[36px] w-[255px] bg-white rounded-xl p-[16px_18px_14px] shadow-[0_4px_20px_rgba(0,0,0,0.06),0_8px_40px_rgba(0,0,0,0.04)] z-10 cursor-pointer"
                  style={{ rotate: 2 }}
                >
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 z-20">
                    <div
                      className="w-5 h-3.25 rounded-full relative"
                      style={{
                        background: "linear-gradient(145deg, #444, #222)",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                      }}
                    >
                      <div
                        className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-[3.5px] h-[9px] rounded-b"
                        style={{ background: "#000" }}
                      />
                    </div>
                  </div>
                  <div className="rounded-lg p-[12px_14px] bg-[#f7f7f7]">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-[20px] leading-none">🗺️</span>
                      <span className="text-[18px] font-extrabold text-[#888] opacity-60">
                        03
                      </span>
                      <span className="text-[14px] font-bold text-black leading-tight">
                        Intuitive Navigation (UX)
                      </span>
                    </div>
                    <p className="text-[10.5px] leading-[1.55] text-[#555] font-normal">
                      Don't make the user think. Your structure should be so clear
                      that anyone finds what they need in a couple of clicks.
                    </p>
                  </div>
                </motion.div>

                {/* Card 4 */}
                <motion.div
                  initial={{ opacity: 0, x: 30, rotate: -3 }}
                  whileInView={{ opacity: 1, x: 0, rotate: -3 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ delay: 0.4 }}
                  className="absolute top-[415px] right-[30px] w-[255px] bg-white rounded-xl p-[16px_18px_14px] shadow-[0_4px_20px_rgba(0,0,0,0.06),0_8px_40px_rgba(0,0,0,0.04)] z-10 cursor-pointer"
                  style={{ rotate: -3 }}
                >
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 z-20">
                    <div
                      className="w-5 h-3.25 rounded-full relative"
                      style={{
                        background: "linear-gradient(145deg, #8b6fc0, #6144A2)",
                        boxShadow: "0 2px 6px rgba(97,68,162,0.5)",
                      }}
                    >
                      <div
                        className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-[3.5px] h-[9px] rounded-b"
                        style={{ background: "#4e3588" }}
                      />
                    </div>
                  </div>
                  <div className="rounded-lg p-[12px_14px] bg-[#f3f0fa]">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-[20px] leading-none">🎯</span>
                      <span className="text-[18px] font-extrabold text-[#6144A2] opacity-60">
                        04
                      </span>
                      <span className="text-[14px] font-bold text-black leading-tight">
                        Clear Calls to Action
                      </span>
                    </div>
                    <p className="text-[10.5px] leading-[1.55] text-[#555] font-normal">
                      What do you want users to do? Buy, book a call, subscribe?
                      CTA buttons must stand out visually, be strategically placed,
                      and state exactly what happens next.
                    </p>
                  </div>
                </motion.div>

                {/* Card 5 */}
                <motion.div
                  initial={{ opacity: 0, x: -30, rotate: 1.5 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 1.5 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ delay: 0.5 }}
                  className="absolute top-[540px] left-[58px] w-[255px] bg-white rounded-xl p-[16px_18px_14px] shadow-[0_4px_20px_rgba(0,0,0,0.06),0_8px_40px_rgba(0,0,0,0.04)] z-10 cursor-pointer"
                  style={{ rotate: 1.5 }}
                >
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 z-20">
                    <div
                      className="w-5 h-3.25 rounded-full relative"
                      style={{
                        background: "linear-gradient(145deg, #b0c8da, #9ABACF)",
                        boxShadow: "0 2px 6px rgba(154,186,207,0.5)",
                      }}
                    >
                      <div
                        className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-[3.5px] h-[9px] rounded-b"
                        style={{ background: "#7da4c0" }}
                      />
                    </div>
                  </div>
                  <div className="rounded-lg p-[12px_14px] bg-[#f0f5f9]">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-[20px] leading-none">👁️</span>
                      <span className="text-[18px] font-extrabold text-[#7a9bc0] opacity-60">
                        05
                      </span>
                      <span className="text-[14px] font-bold text-black leading-tight">
                        Visual Hierarchy & Typography
                      </span>
                    </div>
                    <p className="text-[10.5px] leading-[1.55] text-[#555] font-normal">
                      Proper whitespace, readable fonts, and balanced color
                      contrast guide the reader's eye straight to what matters
                      most, preventing visual fatigue.
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Footer */}
              <div className="relative z-10 flex flex-col items-center gap-1.5 pb-1">
                <div className="w-10 h-0.5 bg-[#E0E0E0] rounded-sm" />
                <div className="flex items-center gap-1.75">
                  <span className="text-[18px] font-black text-black tracking-[-0.5px] leading-none">
                    URICE
                  </span>
                  <div className="flex flex-col items-end gap-0.25">
                    <div className="w-1.5 h-1.5 bg-[#6144A2] rounded-full" />
                    <div className="w-1.5 h-1.5 bg-[#6144A2] rounded-sm" />
                  </div>
                </div>
                <span className="text-[10px] text-[#999] font-normal tracking-[2px] uppercase">
                  Technologies
                </span>
                <div className="text-[11px] text-[#6144A2] font-medium text-center leading-tight">
                  Which pillar does your website need most?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
