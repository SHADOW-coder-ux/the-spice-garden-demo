"use client";

import { Link } from "react-scroll";
import { navLinks } from "@/data/navLinks";

export interface NavProps {
  containerStyles?: string;
  linkStyles?: string;
}

export default function Nav({ containerStyles = "", linkStyles = "" }: NavProps) {
  return (
    <nav className={containerStyles} aria-label="Primary Navigation">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          spy
          smooth
          offset={link.offset}
          duration={550}
          activeClass="!text-gold"
          className={linkStyles}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}
