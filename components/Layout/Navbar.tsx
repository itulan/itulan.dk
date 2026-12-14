import { config, Links, useCustomPageContext } from "@/index";
import { useState } from "react";

import "@assets/css/hamburgers.css";
import navbarLogo from "@assets/img/common/navbar_logo2.png?format=webp&imagetools";
import {
  DiscordLogoIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { LanguageSelector } from "./LanguageSelector";

export function Navbar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { urlPathname, $t } = useCustomPageContext();

  const routes = [
    {
      name: $t("layout.navbar.buyTickets"),
      path: "/tickets",
      id: "tickets",
    },
    {
      name: $t("layout.navbar.schedule"),
      path: "/schedule",
      id: "schedule",
    },
    {
      name: $t("layout.navbar.tournaments"),
      path: "/tournaments",
      id: "tournaments",
    },
    {
      name: $t("layout.navbar.faq"),
      path: "/information",
      id: "faq",
    },
    {
      name: $t("layout.navbar.gallery"),
      path: "/gallery",
      id: "gallery",
    },
    {
      name: $t("layout.navbar.sponsor"),
      path: "/sponsors",
      id: "sponsors",
    },
    {
      name: $t("layout.navbar.partner"),
      path: "/partner",
      id: "partner",
    },
  ];

  const toggleOpen = () => setMobileNavOpen((prev) => !prev);
  const closeMenu = () => setMobileNavOpen(false);

  return (
    <nav
      className={`navbar absolute top-0 left-0 z-50 flex w-full flex-row flex-wrap items-center justify-between px-4 py-2 duration-300 motion-safe:transition-colors ${
        mobileNavOpen
          ? "bg-primary border-b-4 border-white xl:border-none xl:bg-transparent"
          : "bg-transparent"
      }`}
    >
      {/* Left: Brand Logo */}
      <div className="flex items-center">
        <Links.Link
          href="/"
          tabIndex={0}
          onClick={closeMenu}
          className="font-anton mx-4 tracking-[0.2rem] no-underline xl:mx-8"
        >
          <img
            src={navbarLogo}
            fetchPriority="high"
            width={318}
            height={95}
            alt="ITU LAN logo"
            className="h-7.5 w-auto"
            loading="eager"
          />
        </Links.Link>
      </div>

      {/* Right (Mobile): Hamburger Button */}
      <div className="flex justify-end xl:hidden">
        <button
          type="button"
          onClick={toggleOpen}
          aria-label={$t("layout.navbar.toggleNavigation")}
          aria-controls="nav-collapse"
          aria-expanded={mobileNavOpen}
          className={`btn btn-ghost btn-square hamburger hamburger-collapse outline-none focus:outline-none ${
            mobileNavOpen ? "is-active" : ""
          }`}
        >
          <span className="hamburger-box">
            <span className="hamburger-inner"></span>
          </span>
        </button>
      </div>

      {/* Collapsible Content (Animated Height Wrapper) */}
      <div
        id="nav-collapse"
        className={`grid w-full motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-in-out xl:flex xl:w-auto xl:flex-1 xl:items-center xl:justify-between ${
          mobileNavOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0 xl:pointer-events-auto xl:opacity-100"
        }`}
      >
        <div className="flex flex-col items-center overflow-hidden xl:flex-1 xl:flex-row xl:items-center xl:justify-between xl:overflow-visible">
          {/* Navigation Routes */}
          <ul className="menu menu-vertical xl:menu-horizontal w-full flex-nowrap items-center justify-between px-0 pt-4 xl:w-full xl:pt-0">
            {routes.map((route) => {
              const isActive =
                urlPathname === route.path ||
                (route.path !== "/" && urlPathname.startsWith(route.path));

              return (
                <li
                  key={route.id}
                  id={`link-${route.id}`}
                  className="w-full min-w-fit xl:w-min"
                >
                  <Links.Link
                    href={route.path}
                    onClick={closeMenu}
                    className={`group mx-auto justify-center text-white no-underline hover:bg-transparent focus:bg-transparent active:bg-transparent! xl:mx-2 ${
                      isActive ? "xl:text-gray" : ""
                    }`}
                  >
                    <span className="font-retro group-hover:text-secondary relative text-center text-[2rem] leading-none tracking-[2px] uppercase duration-200 motion-safe:transition-all max-xl:group-hover:italic max-xl:group-hover:[text-shadow:4px_4px_0px_#000000] xl:text-[14px] xl:tracking-normal xl:after:absolute xl:after:right-0 xl:after:bottom-0 xl:after:left-0 xl:after:m-auto xl:after:h-0.5 xl:after:w-0 xl:after:bg-white xl:after:duration-200 xl:after:content-[''] motion-safe:xl:after:transition-all">
                      {route.name}
                    </span>
                  </Links.Link>
                </li>
              );
            })}
          </ul>

          {/* Social Media Icons */}
          <ul className="menu menu-horizontal my-4 min-w-max items-center justify-center px-0 xl:my-0">
            {config.links.discord && (
              <li>
                <a
                  href={config.links.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mx-5 p-2 hover:bg-transparent focus:bg-transparent xl:mx-1.25"
                >
                  <DiscordLogoIcon
                    alt="Discord logo"
                    size={25}
                    className="duration-200 group-hover:scale-[1.4] group-hover:filter-[invert(34%)_sepia(90%)_saturate(5228%)_hue-rotate(276deg)_brightness(98%)_contrast(101%)] motion-safe:transition-all"
                  />
                </a>
              </li>
            )}
            {config.links.instagram && (
              <li>
                <a
                  href={config.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mx-5 p-2 hover:bg-transparent focus:bg-transparent xl:mx-1.25"
                >
                  <InstagramLogoIcon
                    alt="Instagram logo"
                    size={25}
                    className="duration-200 group-hover:scale-[1.4] group-hover:filter-[invert(34%)_sepia(90%)_saturate(5228%)_hue-rotate(276deg)_brightness(98%)_contrast(101%)] motion-safe:transition-all"
                  />
                </a>
              </li>
            )}
            {config.links.facebook && (
              <li>
                <a
                  href={config.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mx-5 p-2 hover:bg-transparent focus:bg-transparent xl:mx-1.25"
                >
                  <FacebookLogoIcon
                    alt="Facebook logo"
                    size={25}
                    className="duration-200 group-hover:scale-[1.4] group-hover:filter-[invert(34%)_sepia(90%)_saturate(5228%)_hue-rotate(276deg)_brightness(98%)_contrast(101%)] motion-safe:transition-all"
                  />
                </a>
              </li>
            )}
          </ul>
          <LanguageSelector />
        </div>
      </div>
    </nav>
  );
}
