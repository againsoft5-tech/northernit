"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LayoutGrid, LogOut, ShoppingBag, Truck } from "lucide-react";
import { Icon } from "./Icon";
import { initials, useAuth } from "@/lib/auth";

/** Header account icon. Hover (or keyboard focus) opens a small menu: login / register, or the customer's shortcuts. */
export function AccountMenu() {
  const { customer, signOut } = useAuth();
  const router = useRouter();
  const row = "flex items-center gap-3 px-3 py-2.5 rounded-[6px] hover:bg-paper text-[14.5px]";
  const drop = () => (document.activeElement as HTMLElement | null)?.blur();

  return (
    <div className="group relative hidden sm:block">
      <Link href="/account" className="p-2.5 hover:text-signal flex items-center" aria-label={customer ? `My account (${customer.name})` : "Login / register"}>
        {customer
          ? customer.avatar
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={customer.avatar} alt="" className="h-[26px] w-[26px] rounded-full object-cover" />
            : <span className="h-[26px] w-[26px] rounded-full bg-signal text-white grid place-items-center text-[11px] font-bold leading-none">{initials(customer.name)}</span>
          : <Icon name="account" className="!w-[22px] !h-[22px]" />}
      </Link>
      <div role="menu" className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition absolute right-0 top-full pt-2 z-50 w-[270px] text-ink">
        <div className="bg-white border-[1.5px] border-ink shadow-xl p-3">
          {customer ? (
            <>
              <div className="px-3 py-2.5 border-b border-line-2 mb-1"><b className="block truncate">Hi, {customer.name}</b><span className="text-mute text-[13px]">{customer.phone}</span></div>
              <Link href="/account" className={row} onClick={drop}><LayoutGrid size={17} />Dashboard</Link>
              <Link href="/account?tab=orders" className={row} onClick={drop}><ShoppingBag size={17} />My orders</Link>
              <Link href="/account?tab=wishlist" className={row} onClick={drop}><Heart size={17} />Wishlist</Link>
              <Link href="/order-track" className={row} onClick={drop}><Truck size={17} />Track an order</Link>
              <button className={`${row} w-full text-signal border-t border-line-2 mt-1 rounded-none`} onClick={() => { drop(); signOut(); router.push("/"); }}><LogOut size={17} />Logout</button>
            </>
          ) : (
            <>
              <div className="px-1 pb-3"><b className="block">Welcome to NorthernIT</b><span className="text-mute text-[13px]">Track orders, save your details and check out faster.</span></div>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" className="btn btn-sm justify-center" onClick={drop}>Login</Link>
                <Link href="/register" className="btn btn-sm btn-line justify-center" onClick={drop}>Register</Link>
              </div>
              <p className="text-[12.5px] text-mute mt-2.5 text-center">New here? Registration takes 30 seconds.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
