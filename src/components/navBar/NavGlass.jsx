import { Fragment } from "react";

// Red moves the page behind the bar sideways and green moves it up or down. Grey keeps it in place,
// so only the rim bends, like the edge of thick glass.
const displacementMap = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 80" preserveAspectRatio="none">
  <linearGradient id="red" x1="1" x2="0"><stop stop-color="red" stop-opacity="0"/><stop offset="1" stop-color="red"/></linearGradient>
  <rect width="1440" height="80"/>
  <rect width="1440" height="80" rx="20" fill="url(#red)"/>
  <rect x="3" y="3" width="1434" height="74" rx="20" fill="hsl(0 0% 50% / .75)" style="filter:blur(6px)"/>
</svg>`)}`;

// Each colour bends by a different amount, which gives the glass its blue and orange fringes.
const channels = [
  { name: "red", scale: -80, matrix: "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" },
  { name: "green", scale: -58, matrix: "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" },
  { name: "blue", scale: -36, matrix: "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" },
];

// Brightens dark parts of the page so their colours glow through, and holds white back so the menu stays readable.
const glow = "0 .37 .6 .7 .66";

export default function NavGlass() {
  return (
    <>
      <svg aria-hidden className="absolute h-0 w-0">
        <filter id="nav-glass" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
          <feImage href={displacementMap} width="100%" height="100%" preserveAspectRatio="none" result="map" />
          {channels.map(({ name, scale, matrix }) => (
            <Fragment key={name}>
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feColorMatrix values={matrix} result={name} />
            </Fragment>
          ))}
          <feBlend in="red" in2="green" mode="screen" />
          <feBlend in2="blue" mode="screen" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={glow} />
            <feFuncG type="table" tableValues={glow} />
            <feFuncB type="table" tableValues={glow} />
          </feComponentTransfer>
        </filter>
      </svg>
      {/* Safari and Firefox can't draw an SVG filter here. Only Chromium knows app-region, so they keep the plain
          blur. The glass starts above the screen because its top rim lets a sharp strip of the page through. */}
      <div className="absolute inset-x-0 -top-6 bottom-0 -z-10 bg-[#0E0C15]/10 backdrop-blur-md backdrop-brightness-70 backdrop-saturate-200 supports-[app-region:drag]:backdrop-filter-[url(#nav-glass)_blur(10px)_saturate(1.35)]" />
    </>
  );
}
