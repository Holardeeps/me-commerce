"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart-store";
import {
  Bars3Icon,
  ShoppingCartIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const { items } = useCartStore();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href={"/"} className="hover:text-blue-600">
          ME-Commerce
        </Link>
        <div className="hidden md:flex space-x-6">
          <Link href={"/"} className="">
            Home
          </Link>
          <Link href={"/products"} className="hover:text-blue-600">
            Products
          </Link>
          <Link href={"/checkout"} className="hover:text-blue-600">
            Checkout
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link href={"/checkout"} className="relative">
            <ShoppingCartIcon className="size-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <Button
            variant={"ghost"}
            className="md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <XMarkIcon /> : <Bars3Icon />}
          </Button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="md:hiden bg-white shadow-md">
          <ul className="flex flex-col p-4 space-y-2">
            <li className="block hover:text-blue-600">
              <Link href={"/"} onClick={() => setMobileOpen((prev) => !prev)}>
                Home
              </Link>
            </li>
            <li className="block hover:text-blue-600">
              <Link
                href={"/products"}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                Products
              </Link>
            </li>
            <li className="block hover:text-blue-600">
              <Link
                href={"/checkout"}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                Checkout
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </nav>
  );
};

export default Navbar;
