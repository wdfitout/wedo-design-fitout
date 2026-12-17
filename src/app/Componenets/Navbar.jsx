"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  FaTiktok,
  FaInstagram,
  FaPinterest,
  FaLinkedin,
  FaFacebook,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { HiChevronDown } from "react-icons/hi";

// Navigation links
const navLinks = [
  { title: "Home", path: "/" },
  {
    title: "Services",
    submenu: [
      {
        title: "Commercial",
        path: "/commercial-interior-design-dubai",
        children: [
          { title: "Beauty Salon", path: "/beauty-salon-interior-design-dubai" },
          { title: "Office", path: "/office-interior-design-dubai" },
          { title: "Barber", path: "/commercial-interior-design-dubai" },
          { title: "Hotel", path: "/hotel-interior-design-dubai" },
          { title: "Landscape", path: "/landscape-design-dubai" },
          { title: "Restaurant", path: "/restaurant-interior-design" },
        ],
      },
      {
        title: "Residential",
        path: "/home-interior-design-dubai",
        children: [
          { title: "Villa", path: "/villa-interior-design-dubai" },
          { title: "Apartment", path: "/apartment-interior-design-dubai" },
          { title: "Bedroom", path: "/villa-interior-design-dubai" },
          { title: "Living Room", path: "/villa-interior-design-dubai" },
          { title: "Kitchen", path: "/villa-interior-design-dubai" },
          { title: "Majlis", path: "/villa-interior-design-dubai" },
        ],
      },
      {
        title: "Renovation",
        path: "/renovation-dubai",
        children: [
          { title: "Villa Renovation", path: "/villa-renovation-dubai" },
          { title: "Apartment Renovation", path: "/apartment-renovation-dubai" },
          { title: "Office Renovation", path: "/office-renovation-dubai" },
          { title: "Retail Renovation", path: "/retail-renovation-dubai" },
          { title: "Kitchen Renovation", path: "/kitchen-renovation-dubai" },
          { title: "Bathroom Renovation", path: "/bathroom-renovation-dubai" },
        ],
      },
      {
        title: "Furniture",
        path: "/da-vinci-tower-pagani-furniture",
        description: "Custom furniture and joinery made in our own Dubai factory.",
      },
    ],
  },
  { title: "Projects", path: "/gallery" },
  { title: "Guides", path: "/blogs" },
  { title: "About Us", path: "/about-us" },
  { title: "Contact Us", path: "/contact-us" },
];

// Featured project: add your actual local image path when available.
const featuredProject = {
  image: "/images/penth4.webp",
  alt: "Il Primo penthouse interior design",
  path: "/gallery",
  title: "See our award-winning work",
};

// Social media links
const socialLinks = [
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/we.do.uae/",
    label: "Instagram",
    hoverColor: "hover:text-pink-500",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/company/wedointerior/",
    label: "LinkedIn",
    hoverColor: "hover:text-blue-600",
  },
  {
    icon: FaPinterest,
    href: "https://www.pinterest.com/wedo_interior/",
    label: "Pinterest",
    hoverColor: "hover:text-red-500",
  },
  {
    icon: FaFacebook,
    href: "https://www.facebook.com/wedointerior",
    label: "Facebook",
    hoverColor: "hover:text-blue-500",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@wedo_interior/",
    label: "TikTok",
    hoverColor: "hover:text-teal-500",
  },
];

const SocialIcons = ({ mobile = false }) => (
  <div
    className={
      mobile
        ? "flex items-center gap-5 pt-3 text-lg"
        : "flex items-center gap-2 text-sm xl:text-base"
    }
    aria-label="WE DO social media links"
  >
    {socialLinks.map((social) => {
      const Icon = social.icon;
      return (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit WE DO on ${social.label}`}
          className={`${social.hoverColor} transition-colors`}
        >
          <Icon aria-hidden="true" focusable="false" />
        </a>
      );
    })}
  </div>
);

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState(null);

  const desktopServicesRef = useRef(null);
  const desktopTriggerRef = useRef(null);
  const desktopPanelRef = useRef(null);
  const mobileToggleRef = useRef(null);

  const closeMobileMenu = () => {
    setNavbarOpen(false);
    setMobileServicesOpen(false);
    setOpenMobileCategory(null);
  };

  // Scroll background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on outside click or Escape.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        desktopServicesRef.current &&
        !desktopServicesRef.current.contains(event.target)
      ) {
        setDesktopServicesOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      if (desktopServicesOpen) {
        setDesktopServicesOpen(false);
        if (desktopServicesRef.current?.contains(document.activeElement)) {
          desktopTriggerRef.current?.focus();
        }
      }

      if (navbarOpen) {
        closeMobileMenu();
        mobileToggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [desktopServicesOpen, navbarOpen]);

  // Reset menus when switching between desktop and mobile.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleResize = (event) => {
      if (event.matches) {
        closeMobileMenu();
      } else {
        setDesktopServicesOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        desktopServicesOpen
          ? "bg-[#121212]"
          : scrolled || navbarOpen
            ? "bg-[#121212]/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
      }`}
    >
      {/* Top gradient line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#caa193] to-[#a0624d]"
      />

      <div className="relative h-[56px] lg:h-[82px] px-4 lg:px-6 text-white">
        {/* Desktop header */}
        <div className="hidden lg:grid grid-cols-[auto_minmax(0,1fr)_auto] items-center h-full gap-3 xl:gap-6">
          <Link href="/" className="flex items-center" aria-label="WE DO homepage">
            <Image
              src="/images/logo.svg"
              alt="WE DO Logo"
              width={250}
              height={40}
              className="w-36 xl:w-44"
              priority
            />
          </Link>

          {/* Desktop navigation links */}
          <div className="flex items-center justify-center h-full gap-4 xl:gap-7">
            {navLinks.map((link) => {
              if (link.submenu?.length) {
                return (
                  <div
                    key={link.title}
                    ref={desktopServicesRef}
                    className="flex items-center h-full"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        setDesktopServicesOpen(true);
                      }
                    }}
                    onPointerLeave={(event) => {
                      if (
                        event.pointerType === "mouse" &&
                        !desktopPanelRef.current?.contains(document.activeElement)
                      ) {
                        setDesktopServicesOpen(false);
                      }
                    }}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setDesktopServicesOpen(false);
                      }
                    }}
                  >
                    {/* Services trigger */}
                    <button
                      ref={desktopTriggerRef}
                      type="button"
                      aria-expanded={desktopServicesOpen}
                      aria-controls="desktop-services-menu"
                      onClick={(event) => {
                        const pointerType = event.nativeEvent.pointerType;
                        if (
                          event.detail === 0 ||
                          pointerType === "touch" ||
                          pointerType === "pen"
                        ) {
                          setDesktopServicesOpen((prev) => !prev);
                        } else {
                          setDesktopServicesOpen(true);
                        }
                      }}
                      className={`relative flex items-center gap-1 h-full text-[11px] xl:text-[13px] uppercase tracking-wide transition-colors duration-300 ${
                        desktopServicesOpen
                          ? "text-[#caa193]"
                          : "text-white hover:text-[#caa193]"
                      }`}
                    >
                      Services
                      <HiChevronDown
                        aria-hidden="true"
                        className={`text-sm text-[#caa193] transition-transform duration-300 ${
                          desktopServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-5 left-0 h-[2px] bg-[#caa193] transition-all duration-300 ${
                          desktopServicesOpen ? "w-full" : "w-0"
                        }`}
                      />
                    </button>

                    {/* DESKTOP SERVICES MEGA MENU - updated palette and typography */}
                    <div
                      id="desktop-services-menu"
                      ref={desktopPanelRef}
                      hidden={!desktopServicesOpen}
                      className="absolute top-full left-0 right-0 z-50 bg-[#121212] border-y border-white/10 shadow-2xl max-h-[calc(100dvh-84px)] overflow-y-auto"
                    >
                      <div className="max-w-[1600px] mx-auto grid grid-cols-[1fr_1fr_1fr_1fr_1.3fr] gap-6 xl:gap-10 px-8 xl:px-14 2xl:px-[90px] py-10 xl:py-12">
                        {link.submenu.map((item) => (
                          <div key={item.title} className="min-w-0">
                            {/* Category heading */}
                            <Link
                              href={item.path}
                              onClick={() => setDesktopServicesOpen(false)}
                              className="inline-block mb-5 text-[#caa193] font-medium text-[12px] xl:text-[13px] uppercase tracking-[0.15em] hover:text-white transition-colors"
                            >
                              {item.title}
                            </Link>

                            {item.children?.length > 0 ? (
                              <div className="flex flex-col gap-3">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.title}
                                    href={child.path}
                                    onClick={() => setDesktopServicesOpen(false)}
                                    className="text-white/80 text-[12px] xl:text-[13px] leading-6 font-light hover:text-[#caa193] transition-colors duration-300"
                                  >
                                    {child.title}
                                  </Link>
                                ))}
                              </div>
                            ) : (
                              <div>
                                <p className="text-white/60 text-[12px] xl:text-[13px] font-light leading-relaxed">
                                  {item.description}
                                </p>
                                <Link
                                  href={item.path}
                                  onClick={() => setDesktopServicesOpen(false)}
                                  className="inline-block mt-4 text-[#caa193] text-[12px] xl:text-[13px] font-normal hover:text-white transition-colors duration-300"
                                >
                                  Explore furniture &rarr;
                                </Link>
                              </div>
                            )}
                          </div>
                        ))}

                        {/* Featured project column */}
                        <Link
                          href={featuredProject.path}
                          onClick={() => setDesktopServicesOpen(false)}
                          className="group/project block min-w-0"
                        >
                          <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-[#1c1c1c]">
                            {featuredProject.image ? (
                              <Image
                                src={featuredProject.image}
                                alt={featuredProject.alt}
                                fill
                                sizes="(min-width: 1536px) 340px, 260px"
                                className="object-cover transition-transform duration-700 group-hover/project:scale-105"
                              />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center p-5 text-center text-[12px] font-light text-white/40">
                                [Photo: Il Primo penthouse]
                              </div>
                            )}
                          </div>
                          <p className="mt-3 text-[#caa193] text-[12px] xl:text-[13px] font-normal group-hover/project:text-white transition-colors duration-300">
                            {featuredProject.title} &rarr;
                          </p>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              {/* Standard desktop navigation links */}
              return (
                <Link
                  key={link.title}
                  href={link.path}
                  className="relative group flex items-center h-full text-white text-[11px] xl:text-[13px] uppercase tracking-wide whitespace-nowrap hover:text-[#caa193] transition-colors duration-300"
                >
                  {link.title}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 bottom-5 h-[2px] w-0 bg-[#caa193] transition-all duration-300 group-hover:w-full"
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop contact and social media */}
          <div className="flex items-center justify-end gap-3 text-[12px] xl:text-[14px] whitespace-nowrap">
            <a
              href="tel:+971588075603"
              aria-label="Call WE DO at +971 58 807 5603"
              className="flex items-center gap-1 hover:text-[#caa193] transition-colors"
            >
              <FaPhoneAlt aria-hidden="true" />
              <span className="hidden xl:inline">+971 58 807 5603</span>
            </a>
            <a
              href="https://wa.me/971588075603"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with WE DO on WhatsApp"
              className="flex items-center gap-1 hover:text-[#97c38d] transition-colors"
            >
              <FaWhatsapp aria-hidden="true" />
              <span className="hidden xl:inline">+971 58 807 5603</span>
            </a>
            <SocialIcons />
          </div>
        </div>

        {/* Mobile header - unchanged */}
        <div className="lg:hidden flex items-center justify-between h-full">
          <Link
            href="/"
            aria-label="WE DO homepage"
            className="flex items-center"
            onClick={closeMobileMenu}
          >
            <Image
              src="/images/logo.svg"
              alt="WE DO Logo"
              width={250}
              height={40}
              className="w-28"
              priority
            />
          </Link>
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => {
              if (navbarOpen) {
                closeMobileMenu();
              } else {
                setNavbarOpen(true);
              }
            }}
            className="text-white"
            aria-label={navbarOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={navbarOpen}
            aria-controls="mobile-navigation-menu"
          >
            {navbarOpen ? (
              <IoMdCloseCircleOutline aria-hidden="true" className="text-4xl" />
            ) : (
              <Image
                src="/images/bars.svg"
                alt=""
                width={80}
                height={10}
                className="w-8 h-6"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile accordion menu - unchanged */}
      <div
        id="mobile-navigation-menu"
        hidden={!navbarOpen}
        className="lg:hidden bg-[#100f0d] border-t border-white/10 max-h-[calc(100dvh-58px)] overflow-y-auto overscroll-contain"
      >
        <div className="px-6 pt-2 pb-8">
          {navLinks.map((link) => {
            if (link.submenu?.length) {
              return (
                <div key={link.title} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-menu"
                    onClick={() => {
                      setMobileServicesOpen((prev) => !prev);
                      setOpenMobileCategory(null);
                    }}
                    className={`w-full flex items-center justify-between py-5 text-[22px] transition-colors ${
                      mobileServicesOpen ? "text-[#c49a78]" : "text-[#e5dfd7]"
                    }`}
                  >
                    Services
                    <HiChevronDown
                      aria-hidden="true"
                      className={`text-xl transition-transform duration-300 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id="mobile-services-menu"
                    hidden={!mobileServicesOpen}
                    className="border-l border-white/15 pl-4 mb-4"
                  >
                    {link.submenu.map((item, index) => {
                      const isOpen = openMobileCategory === index;
                      const hasChildren = item.children?.length > 0;
                      const categoryId = `mobile-service-category-${index}`;

                      return (
                        <div key={item.title}>
                          {hasChildren ? (
                            <div
                              className={`flex items-center justify-between transition-colors ${
                                isOpen ? "text-[#c49a78]" : "text-[#bcb6ad]"
                              }`}
                            >
                              <Link
                                href={item.path}
                                onClick={closeMobileMenu}
                                className="flex-1 py-4 text-[16px] font-semibold uppercase tracking-[0.15em]"
                              >
                                {item.title}
                              </Link>
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={categoryId}
                                aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.title}`}
                                onClick={() => setOpenMobileCategory(isOpen ? null : index)}
                                className="flex items-center justify-center w-11 h-12 text-[23px] font-light"
                              >
                                <span aria-hidden="true">{isOpen ? "\u2212" : "+"}</span>
                              </button>
                            </div>
                          ) : (
                            <Link
                              href={item.path}
                              onClick={closeMobileMenu}
                              className="block py-4 text-[#bcb6ad] text-[16px] font-semibold uppercase tracking-[0.15em] hover:text-[#c49a78]"
                            >
                              {item.title}
                            </Link>
                          )}

                          {hasChildren && (
                            <div id={categoryId} hidden={!isOpen} className="pl-4 pb-3">
                              {item.children.map((child) => (
                                <Link
                                  key={child.title}
                                  href={child.path}
                                  onClick={closeMobileMenu}
                                  className="block py-3.5 text-[#e5dfd7] text-[19px] font-normal hover:text-[#c49a78] transition-colors"
                                >
                                  {child.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <div key={link.title} className="border-b border-white/10">
                <Link
                  href={link.path}
                  onClick={closeMobileMenu}
                  className="block py-5 text-[22px] font-normal text-[#e5dfd7] hover:text-[#c49a78] transition-colors"
                >
                  {link.title}
                </Link>
              </div>
            );
          })}

          {/* Mobile contact and social media */}
          <div className="pt-6 space-y-4 text-[#e5dfd7]">
            <a
              href="tel:+971588075603"
              aria-label="Call WE DO at +971 58 807 5603"
              className="flex items-center gap-3 text-[15px] hover:text-[#c49a78]"
            >
              <FaPhoneAlt aria-hidden="true" />
              <span>+971 58 807 5603</span>
            </a>
            <a
              href="https://wa.me/971588075603"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with WE DO on WhatsApp"
              className="flex items-center gap-3 text-[15px] hover:text-[#97c38d]"
            >
              <FaWhatsapp aria-hidden="true" />
              <span>+971 58 807 5603</span>
            </a>
            <SocialIcons mobile />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
