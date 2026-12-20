import { DesktopNavbar } from '@/components/navbar/desktop-navbar';
import { NavbarMobile } from '@/components/navbar/navbar-mobile';

export function Navbar() {
  return (
    <>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute pointer-events-none"
      >
        <defs>
          <filter
            id="konf-sticker-white"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="4"
              result="dilated"
            />
            <feGaussianBlur
              in="dilated"
              stdDeviation="1.2"
              result="blurred"
            />
            <feComponentTransfer in="blurred" result="roundMask">
              <feFuncA type="linear" slope="20" intercept="-8" />
            </feComponentTransfer>
            <feFlood floodColor="#FFFFFF" result="white" />
            <feComposite
              in="white"
              in2="roundMask"
              operator="in"
              result="outline"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id="konf-sticker-white-lg"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="10"
              result="dilated"
            />
            <feGaussianBlur
              in="dilated"
              stdDeviation="2.5"
              result="blurred"
            />
            <feComponentTransfer in="blurred" result="roundMask">
              <feFuncA type="linear" slope="20" intercept="-8" />
            </feComponentTransfer>
            <feFlood floodColor="#FFFFFF" result="white" />
            <feComposite
              in="white"
              in2="roundMask"
              operator="in"
              result="outline"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id="konf-sticker-white-sm"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="2.5"
              result="dilated"
            />
            <feGaussianBlur
              in="dilated"
              stdDeviation="0.8"
              result="blurred"
            />
            <feComponentTransfer in="blurred" result="roundMask">
              <feFuncA type="linear" slope="20" intercept="-8" />
            </feComponentTransfer>
            <feFlood floodColor="#FFFFFF" result="white" />
            <feComposite
              in="white"
              in2="roundMask"
              operator="in"
              result="outline"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id="konf-social-outline"
            x="-45%"
            y="-45%"
            width="190%"
            height="190%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="4.5"
              result="dilated"
            />
            <feGaussianBlur
              in="dilated"
              stdDeviation="2.2"
              result="blurred"
            />
            <feComponentTransfer in="blurred" result="roundMask">
              <feFuncA type="linear" slope="20" intercept="-8" />
            </feComponentTransfer>
            <feFlood floodColor="#FFFFFF" result="white" />
            <feComposite
              in="white"
              in2="roundMask"
              operator="in"
              result="outline"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id="konf-logo-hover"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="4"
              result="dilated"
            />
            <feGaussianBlur
              in="dilated"
              stdDeviation="1.2"
              result="blurred"
            />
            <feComponentTransfer in="blurred" result="roundMask">
              <feFuncA type="linear" slope="20" intercept="-8" />
            </feComponentTransfer>
            <feFlood floodColor="#243031" result="darkBg" />
            <feComposite
              in="darkBg"
              in2="roundMask"
              operator="in"
              result="outline"
            />
            <feFlood floodColor="#C3E3E1" result="mintFill" />
            <feComposite
              in="mintFill"
              in2="SourceAlpha"
              operator="in"
              result="fg"
            />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="fg" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <NavbarMobile />
      <DesktopNavbar />
    </>
  );
}
