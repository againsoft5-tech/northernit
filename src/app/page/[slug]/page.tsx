import { notFound } from "next/navigation";
const pages: Record<string, { title: string; body: string[] }> = {
  warranty: { title: "Warranty", body: ["Every laptop carries the brand’s official warranty, usually one to two years. The warranty period is printed on the product page and on your invoice.", "Claims are handled by the brand’s authorised service centre. Bring the laptop, your invoice and the box if you still have it. We will help with the paperwork and follow-up.", "Warranty does not cover physical damage, liquid damage, unauthorised repair or software problems."] },
  delivery: { title: "Delivery policy", body: ["Tangail town: same-day delivery, ৳60. Other districts: 1 to 3 working days, ৳120, through Pathao, SteadFast or RedX.", "Open the parcel in front of the rider and record a short video. Report any damage within 24 hours."] },
  refund: { title: "Refund & returns", body: ["A laptop that arrives dead or damaged is replaced within 7 days when you have the unboxing video.", "Refunds go back to the original payment method within 5 to 7 working days. Opened items without a fault are not refundable."] },
  privacy: { title: "Privacy policy", body: ["We collect only what we need to deliver your order: name, phone, address and email. We never sell your data.", "Payment card details are handled by the payment gateway and never stored on our servers."] },
  terms: { title: "Terms & conditions", body: ["Prices and stock are updated live but can change without notice. An order is confirmed once our team calls you.", "We may cancel an order if the price was shown in error. In that case you are refunded in full."] },
};
export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return (
    <article className="wrap py-10 max-w-[760px]">
      <div className="eyebrow">Help</div>
      <h1 className="font-display text-5xl font-bold leading-none mt-2">{p.title}</h1>
      <div className="mt-8 space-y-5 text-[16.5px] leading-[1.75] text-ink-2 border-t-[1.5px] border-ink pt-6">{p.body.map((t, i) => (<p key={i}>{t}</p>))}</div>
    </article>
  );
}
