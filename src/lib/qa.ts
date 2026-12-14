/* DEMO DATA, written only so the client can see how customer questions look. Names are placeholders.
   Replace with real questions (and your real answers) before launch. Keyed by product slug. */
export type CustomerQA = { q: string; name: string; place: string; date: string; a?: string; answeredOn?: string };

export const customerQA: Record<string, CustomerQA[]> = {
  "lenovo-loq-15iax9-rtx-4050": [
    { q: "Can I upgrade the RAM to 32 GB later, or only when I buy it?", name: "Sabbir Ahmed", place: "Mymensingh", date: "Dec 9, 2026", a: "Both ways work. You can pick the 32 GB option on this page now (+৳9,500), or bring the laptop to our Tangail showroom later and we will upgrade it for you. Warranty stays valid.", answeredOn: "Dec 9, 2026" },
    { q: "Does the price include Windows? Is the license original?", name: "Nusrat Jahan", place: "Dhaka", date: "Dec 6, 2026", a: "Yes. Windows 11 is installed and activated. The laptop comes with the official brand warranty and the serial number is on your invoice.", answeredOn: "Dec 6, 2026" },
    { q: "Will it run Valorant and GTA V smoothly?", name: "Rafi Hossain", place: "Tangail", date: "Nov 28, 2026", a: "Yes. The RTX 4050 6GB with a 144Hz screen handles both at 1080p with high settings. You can also test it yourself at our showroom before you buy.", answeredOn: "Nov 29, 2026" },
    { q: "How is the battery backup for college classes?", name: "Tamanna Akter", place: "Sirajganj", date: "Nov 21, 2026", a: "It has a 60Wh battery. For classes and browsing you can expect a few hours, but gaming on battery will be much shorter. Keep the charger with you for long gaming sessions.", answeredOn: "Nov 22, 2026" },
    { q: "Can I pay in instalments with a Dutch-Bangla card?", name: "Mahmudul Hasan", place: "Bogura", date: "Dec 12, 2026" },
  ],
};
