/* Extra article content per post: key takeaways, headed sections, laptops mentioned and FAQs. */
export type Section = { id: string; h: string; p: string[] };
export type Extra = { takeaways: string[]; sections: Section[]; picks: string[]; faq: { q: string; a: string }[] };

export const blogExtra: Record<string, Extra> = {
  "how-much-ram-does-a-student-need": {
    takeaways: ["8 GB is the floor for coursework; 16 GB is what keeps a laptop usable for four years.", "CSE, architecture and design students should go straight to 16 GB.", "Check whether the RAM is soldered. A free SODIMM slot means a cheap upgrade later."],
    sections: [
      { id: "short-answer", h: "The short answer", p: ["For most coursework, 8 GB is the floor and 16 GB is the number that keeps a laptop usable for four years. Windows 11 alone takes around 4 GB once it is idle with a browser open."] },
      { id: "who-needs-16", h: "Who should pay for 16 GB", p: ["If you are in a CSE, architecture or design course, go for 16 GB without thinking. Compilers, Android emulators, Figma and Photoshop are all happy to eat what you give them."] },
      { id: "soldered-ram", h: "Why soldered RAM matters", p: ["A laptop with one free SODIMM slot can be upgraded later for around ৳3,500. A soldered 8 GB machine stays 8 GB forever, so ask the seller before you pay."] },
    ],
    picks: ["p25", "p24", "p14"],
    faq: [
      { q: "Is 8 GB RAM enough for a student in 2026?", a: "For documents, browsing and video calls, yes. It gets tight with many browser tabs or any heavy software, so 16 GB is the safer choice if the budget allows." },
      { q: "Can I add more RAM later?", a: "Only if the laptop has a free SODIMM slot. Many thin laptops solder the RAM to the board, and then it cannot be upgraded." },
      { q: "Does more RAM make a laptop faster?", a: "Only when you were running out of it. Past that point, the processor and the SSD matter more." },
    ],
  },
  "rtx-4050-vs-rtx-4060": {
    takeaways: ["In 1080p games the 4060 is usually 15 to 20 percent faster.", "The 4060 has more headroom for ray tracing and CUDA creative apps.", "If the extra cost means stretching with EMI, put the money into 32 GB RAM or a better monitor instead."],
    sections: [
      { id: "the-gap", h: "How big is the gap?", p: ["In 1080p games the gap between the two is usually 15 to 20 percent. That is the difference between 70 fps and 82 fps in a demanding title."] },
      { id: "who-benefits", h: "Who benefits from the 4060", p: ["The 4060 gets more headroom for ray tracing and for creative apps that use CUDA. If you only play esports titles, the 4050 is the better buy."] },
      { id: "our-advice", h: "Our advice", p: ["If the budget stretches without EMI pain, take the 4060. If you would be stretching, spend the difference on 32 GB RAM or a better monitor."] },
    ],
    picks: ["p01", "p03"],
    faq: [
      { q: "Is the RTX 4050 enough for modern games?", a: "Yes, at 1080p it runs current titles on medium to high settings. Very demanding games may need lower settings to stay smooth." },
      { q: "Does the laptop's cooling matter as much as the GPU?", a: "Yes. A well-cooled 4050 can match a throttling 4060, so check reviews for the specific model and not only the GPU name." },
      { q: "Can I pay in EMI for a gaming laptop?", a: "Yes, on selected bank cards for 3 to 12 months. The EMI calculator on the site shows the monthly figure." },
    ],
  },
  "checking-a-used-or-new-laptop-before-you-pay": {
    takeaways: ["Match the serial number on the box, the laptop and the invoice.", "Run a screen test, check every key and port, and look at the battery cycle count.", "A good shop does all of this in front of you. Insist on it."],
    sections: [
      { id: "serial", h: "1. Check the serial number", p: ["Check the serial number on the box matches the one on the laptop and on the invoice. Check the warranty is registered in your name."] },
      { id: "hardware", h: "2. Test the hardware", p: ["Run a screen test for dead pixels, check every key, plug something into each port and look at the battery cycle count."] },
      { id: "in-person", h: "3. Do it in front of the seller", p: ["At Northern IT we do all of this in front of you at the showroom. You should insist on it wherever you buy."] },
    ],
    picks: ["p20", "p02"],
    faq: [
      { q: "How do I check a laptop's battery health?", a: "On Windows, run the battery report command in a terminal, or use the manufacturer's app. Look at the cycle count and the full-charge capacity against the design capacity." },
      { q: "What should I check on the screen?", a: "Show full-colour and white screens in turn and look for dead pixels, yellow patches or backlight bleed. Also check the brightness at both ends." },
      { q: "Is the box seal important?", a: "Yes for a new laptop. A broken seal or a mismatched serial number is a reason to ask questions before you pay." },
    ],
  },
};
