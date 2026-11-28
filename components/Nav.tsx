"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [{ href: "/", label: "Home" }, { href: "/work", label: "Work" }, { href: "/gallery", label: "Gallery" }, { href: "/about", label: "About" }, { href: "/resume", label: "Resume" }];
export default function Nav() {
  const path = usePathname();
  return <header className="nav wrap"><Link href="/" className="brand">HASAN<span>®</span></Link><nav>{links.map(l => <Link key={l.href} className={path === l.href ? "active" : ""} href={l.href}>{l.label}</Link>)}</nav><Link className="contact-link" href="/contact">Let’s talk <span>↗</span></Link></header>;
}