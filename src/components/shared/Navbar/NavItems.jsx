"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { CaretDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavItems = ({ className, setIsSheetOpen }) => {
  const hanldeSheetState = () => {
    if (setIsSheetOpen) {
      setIsSheetOpen((prev) => !prev);
    }
  };
  const pathname = usePathname();

  const navLinks = [
    { id: 1, url: "/services", label: "Services" },
    { id: 2, url: "/gallery", label: "Gallery" },
    { id: 3, url: "/AboutUs", label: "About Us" },
    { id: 4, url: "/blog", label: "Blog" },
  ];

  return (
    <div className="flex flex-col items-center md:flex-row">
      <Button
        asChild
        variant="link"
        onClick={hanldeSheetState}
        className={cn(pathname === "/" ? "underline" : "")}
      >
        <Link href={"/"} className="font-semibold !text-[#0767BD]">
          Home
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="link"
            onClick={hanldeSheetState}
            className={cn(
              pathname === "/hospital-furniture" ||
                pathname === "/medical-equipment"
                ? " underline !text-[#0767BD]"
                : "!text-[#0767BD]",
            )}
          >
            Products <CaretDownIcon className="ml-1 size-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={hanldeSheetState} asChild>
            <Link className="!text-[#0767BD]" href="/hospital-furniture">
              Hospital Furniture
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem onClick={hanldeSheetState} asChild>
            <Link className="!text-[#0767BD]" href="/medical-equipment">
              Medical Equipment
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="flex flex-col items-center md:flex-row">
        {navLinks?.map((link) => (
          <Button
            asChild
            variant="link"
            key={link.id}
            className={cn(pathname === link.url ? "underline" : "")}
            onClick={hanldeSheetState}
          >
            <Link href={link.url} className="font-medium !text-[#0767BD]">
              {link.label}
            </Link>
          </Button>
        ))}
      </div>

      <div className="mt-2 block bg-[#0767BD] md:hidden">
        <Button className="bg-[#0767BD]" asChild>
          <Link  href="/AboutUs#contact-section">Contact Us</Link>
        </Button>
      </div>
    </div>
  );
};

export default NavItems;
