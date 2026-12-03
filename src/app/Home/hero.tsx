"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Caveat } from "next/font/google";
import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "@/components/theme-provider";
import { stacks } from "./stacks";

const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

const PROFILE = {
  name: "Oussama Fannah",
  handle: "@oussama.fannah",
  headline: "Software Engineer",
  tagline: "Building modern web apps, from frontend architecture to backend systems.",
  location: "Morocco",
  joined: "Coding since 2022",
  avatarSrc: "/fdp.webp",
  initials: "",
};

const BANNERS = [2, 5, 6, 7, 8, 9].map((n) => `/banner${n}.webp`);
const DARK_HAND = new Set(["/banner10.webp"]);

const stats = [
  { value: "3+", label: "Years" },
  { value: "20+", label: "Projects" },
  { value: "6K+", label: "Hours" },
];

const TZ = "Africa/Casablanca";

const LINE = "border-dashed border-[var(--foreground)]/25";
const MASK = "linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)";

const CSS = `
.hero-bar{--bar:64px}
@keyframes hero-shrink{from{height:100dvh}to{height:var(--bar)}}
@keyframes hero-logo{from{top:50%}to{top:calc(var(--bar) / 2 - 4px)}}
.hero-intro{animation:hero-shrink 1000ms cubic-bezier(0.76,0,0.24,1) 500ms both}
.hero-intro .hero-logo{animation:hero-logo 1000ms cubic-bezier(0.76,0,0.24,1) 500ms both}
@media (prefers-reduced-motion:reduce){.hero-intro,.hero-intro .hero-logo{animation:none}}
.hero-bar{--bar:64px}
@media(min-width:640px){.hero-bar{--bar:96px}}
.stk-mono svg path{fill:currentColor}
.stk-mono svg path[fill="#FFFFFF"]{fill:var(--background)}
.stk-track{display:flex;width:max-content;animation:stk-left 50s linear infinite}
.stk-track.rev{animation-name:stk-right;animation-duration:60s}
.stk-row:hover .stk-track{animation-play-state:paused}
@keyframes stk-left{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes stk-right{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@media (prefers-reduced-motion:reduce){.stk-track{animation:none}}
html.theme-switching *,html.theme-switching *::before,html.theme-switching *::after{transition:none!important}
html.theme-switching::view-transition-old(root),html.theme-switching::view-transition-new(root){animation:none;mix-blend-mode:normal}
html.theme-switching::view-transition-old(root){z-index:1}
html.theme-switching::view-transition-new(root){z-index:2}
`;

const ICONS = {
  pin: "M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  calendar: "M8 3v3M16 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  arrow: "M7 7 17 17M17 8v9H8",
};

const LOGO_MAIN = [
  "M16.3745 172.16C14.8539 172.16 13.5462 171.705 12.4513 170.796C11.3565 169.948 10.8699 168.19 10.9916 165.524C11.1132 162.554 11.3261 159.463 11.6302 156.251C11.9343 153.039 12.2689 150.039 12.6338 147.251C13.4245 141.13 13.607 136.402 13.1812 133.069C12.8163 129.675 11.8735 127.251 10.3529 125.796C8.89314 124.342 6.91636 123.372 4.42258 122.887C3.2061 122.645 2.23292 122.19 1.50303 121.524C0.773146 120.796 0.408203 119.857 0.408203 118.705C0.408203 117.19 1.01644 116.19 2.23292 115.705C3.38857 115.221 4.87876 114.978 6.70348 114.978C8.10243 114.978 9.89673 115.069 12.0864 115.251C14.3369 115.372 16.7394 115.463 19.294 115.524C21.4229 108.554 23.8254 102.796 26.5017 98.2509C29.1779 93.7055 32.0975 90.1297 35.2603 87.5237C38.4231 84.857 41.7685 83.0085 45.2962 81.9782C48.824 80.8873 52.4735 80.3419 56.2445 80.3419C60.928 80.3419 63.2697 82.0085 63.2697 85.3419C63.2697 86.9782 62.479 88.2206 60.8976 89.0691C59.3162 89.9176 56.9136 90.6146 53.6899 91.16C49.858 91.8267 46.4823 93.0691 43.5628 94.8873C40.704 96.7055 38.1798 99.2812 35.9902 102.615C33.8614 105.948 31.9758 110.251 30.3336 115.524C38.7881 115.342 45.722 114.887 51.1353 114.16C56.5487 113.433 60.7151 112.736 63.6347 112.069C66.615 111.342 68.683 110.978 69.8387 110.978C71.4809 110.978 72.4845 111.372 72.8495 112.16C73.2752 112.948 73.4881 113.796 73.4881 114.705C73.4881 115.736 72.5149 116.796 70.5686 117.887C69.2913 118.615 67.2537 119.433 64.4558 120.342C61.6579 121.19 58.3734 122.039 54.6023 122.887C50.8312 123.675 46.8473 124.342 42.6504 124.887C38.5144 125.372 34.4696 125.615 30.516 125.615C29.5429 125.615 28.6609 125.615 27.8702 125.615C27.2011 129.13 26.5321 132.857 25.863 136.796C25.2548 140.675 24.7074 144.463 24.2208 148.16C23.7342 151.857 23.3084 155.221 22.9435 158.251C22.6393 161.281 22.4569 163.705 22.396 165.524C22.3352 167.766 21.7574 169.433 20.6626 170.524C19.5677 171.615 18.1384 172.16 16.3745 172.16Z",
  "M62.3873 162.342C58.5554 162.342 55.7575 161.19 53.9936 158.887C52.2905 156.524 51.439 153.524 51.439 149.887C51.439 146.433 52.1993 143.099 53.7199 139.887C55.2405 136.615 57.2781 133.493 59.8327 130.524C62.3873 127.554 65.246 124.796 68.4089 122.251C71.5717 119.645 74.765 117.312 77.9886 115.251C81.2731 113.13 84.4055 111.342 87.3859 109.887C90.3663 108.372 92.9513 107.221 95.141 106.433C97.3306 105.645 98.912 105.251 99.8852 105.251C100.919 105.251 101.771 105.524 102.44 106.069C103.17 106.554 103.535 107.524 103.535 108.978C103.535 110.493 102.926 111.857 101.71 113.069C100.493 114.281 99.0033 115.312 97.2394 116.16C94.7456 117.372 91.9173 118.857 88.7544 120.615C85.6524 122.312 82.52 124.251 79.3572 126.433C76.1943 128.615 73.2748 130.948 70.5985 133.433C67.9831 135.918 65.8542 138.524 64.212 141.251C62.5698 143.918 61.7486 146.645 61.7486 149.433C61.7486 150.039 61.8703 150.524 62.1136 150.887C62.3569 151.251 62.8739 151.433 63.6646 151.433C64.6986 151.433 66.0671 150.948 67.7702 149.978C69.4733 148.948 71.3284 147.615 73.3356 145.978C75.3428 144.281 77.35 142.433 79.3572 140.433C81.3643 138.372 83.2195 136.312 84.9225 134.251C86.6864 132.13 88.1462 130.16 89.3019 128.342C90.1534 126.948 91.157 125.796 92.3127 124.887C93.5291 123.978 94.776 123.524 96.0533 123.524C97.0873 123.524 97.9389 123.827 98.6079 124.433C99.3378 124.978 99.7028 125.978 99.7028 127.433C99.7028 127.918 99.6723 129.069 99.6115 130.887C99.5507 132.645 99.4595 134.796 99.3378 137.342C99.277 139.827 99.2466 142.433 99.2466 145.16C99.2466 147.524 99.4595 149.584 99.8852 151.342C100.372 153.039 101.375 153.887 102.896 153.887C104.721 153.887 106.606 153.251 108.553 151.978C110.499 150.645 112.385 148.978 114.209 146.978C116.095 144.918 117.828 142.736 119.41 140.433C120.991 138.13 122.329 135.948 123.424 133.887C124.58 131.766 125.401 130.069 125.887 128.796C126.678 123.463 127.712 119.281 128.989 116.251C130.267 113.16 131.666 110.978 133.186 109.705C134.768 108.433 136.288 107.796 137.748 107.796C139.39 107.796 140.759 108.19 141.854 108.978C143.009 109.766 143.587 111.615 143.587 114.524C143.587 116.039 142.949 118.312 141.671 121.342C140.394 124.372 138.691 127.705 136.562 131.342C136.075 134.069 135.771 136.887 135.65 139.796C135.528 142.705 135.711 145.433 136.197 147.978C137.839 146.827 139.512 145.13 141.215 142.887C142.918 140.584 144.621 138.039 146.324 135.251C148.027 132.402 149.73 129.554 151.433 126.705C153.137 123.796 154.809 121.13 156.451 118.705C158.155 116.281 159.797 114.342 161.378 112.887C163.02 111.372 164.632 110.615 166.214 110.615C167.856 110.615 169.346 110.918 170.684 111.524C172.083 112.069 173.239 113.16 174.151 114.796C175.124 116.372 175.854 118.645 176.341 121.615C176.888 124.524 177.162 128.342 177.162 133.069C177.162 135.554 177.405 137.978 177.892 140.342C178.378 142.645 179.2 144.554 180.355 146.069C181.511 147.524 183.123 148.251 185.191 148.251C188.536 148.251 191.516 147.705 194.132 146.615C196.747 145.463 199.028 144.13 200.975 142.615C202.921 141.099 204.533 139.796 205.81 138.705C207.148 137.554 208.182 136.978 208.912 136.978C210.129 136.978 211.041 137.342 211.649 138.069C212.318 138.736 212.653 139.584 212.653 140.615C212.653 141.221 212.136 142.281 211.102 143.796C210.129 145.251 208.76 146.887 206.996 148.705C205.293 150.463 203.286 152.19 200.975 153.887C198.724 155.524 196.322 156.887 193.767 157.978C191.212 159.069 188.627 159.615 186.012 159.615C181.268 159.615 177.344 158.766 174.242 157.069C171.201 155.312 168.92 152.402 167.4 148.342C165.94 144.221 165.21 138.675 165.21 131.705C165.21 131.281 165.21 130.887 165.21 130.524C165.21 130.16 165.21 129.796 165.21 129.433C165.21 127.918 165.18 126.615 165.119 125.524C165.119 124.433 164.967 123.584 164.663 122.978C163.689 124.615 162.503 126.675 161.104 129.16C159.766 131.645 158.276 134.312 156.634 137.16C154.992 140.009 153.228 142.827 151.342 145.615C149.518 148.402 147.662 150.948 145.777 153.251C143.891 155.554 142.006 157.402 140.12 158.796C138.296 160.19 136.562 160.887 134.92 160.887C133.703 160.887 132.365 160.281 130.905 159.069C129.506 157.857 128.32 156.221 127.347 154.16C126.374 152.039 125.887 149.645 125.887 146.978C123.272 150.251 120.565 153.251 117.767 155.978C114.97 158.645 112.202 160.766 109.465 162.342C106.789 163.978 104.234 164.796 101.801 164.796C99.794 164.796 97.8476 164.221 95.9621 163.069C94.1374 161.918 92.5559 159.857 91.2178 156.887C89.8797 153.918 89.0282 149.705 88.6632 144.251C85.8045 147.827 82.8241 150.978 79.7221 153.705C76.6809 156.433 73.6701 158.554 70.6897 160.069C67.7702 161.584 65.0027 162.342 62.3873 162.342Z",
  "M212.162 161.978C210.703 161.978 209.243 161.493 207.783 160.524C206.384 159.493 205.228 158.039 204.316 156.16C203.404 154.221 202.948 151.887 202.948 149.16C202.948 145.524 203.434 141.645 204.407 137.524C205.441 133.402 206.688 129.281 208.148 125.16C209.608 121.039 211.037 117.16 212.436 113.524C213.105 111.766 213.926 110.584 214.899 109.978C215.873 109.312 217.15 108.978 218.731 108.978C222.32 108.978 224.114 110.766 224.114 114.342C224.114 114.948 223.841 116.13 223.293 117.887C222.746 119.584 222.016 121.675 221.103 124.16C220.252 126.645 219.34 129.342 218.366 132.251C217.454 135.099 216.602 138.009 215.812 140.978C215.082 143.887 214.504 146.645 214.078 149.251C215.477 147.13 217.028 144.493 218.731 141.342C220.495 138.13 222.35 134.766 224.297 131.251C226.304 127.736 228.311 124.463 230.318 121.433C232.325 118.342 234.302 115.827 236.249 113.887C238.195 111.948 240.05 110.978 241.814 110.978C243.335 110.978 244.764 111.281 246.102 111.887C247.501 112.433 248.718 113.524 249.752 115.16C250.786 116.736 251.576 119.009 252.124 121.978C252.732 124.948 253.036 128.857 253.036 133.705C253.036 136.13 253.249 138.493 253.675 140.796C254.161 143.039 254.952 144.918 256.047 146.433C257.142 147.887 258.693 148.615 260.7 148.615C264.167 148.615 267.269 147.978 270.006 146.705C272.743 145.433 275.145 143.948 277.214 142.251C279.282 140.554 281.015 139.069 282.414 137.796C283.265 136.948 283.995 136.281 284.604 135.796C285.273 135.312 285.82 135.069 286.246 135.069C287.523 135.069 288.435 135.402 288.983 136.069C289.591 136.736 289.895 137.645 289.895 138.796C289.895 139.402 289.378 140.524 288.344 142.16C287.31 143.796 285.851 145.675 283.965 147.796C282.14 149.857 280.042 151.857 277.67 153.796C275.298 155.736 272.743 157.342 270.006 158.615C267.269 159.887 264.471 160.524 261.612 160.524C256.807 160.524 252.823 159.675 249.66 157.978C246.558 156.221 244.247 153.312 242.726 149.251C241.206 145.13 240.445 139.524 240.445 132.433C240.445 132.251 240.445 131.948 240.445 131.524C240.445 129.645 240.415 127.978 240.354 126.524C240.354 125.069 240.263 123.887 240.081 122.978C239.046 124.857 237.8 127.099 236.34 129.705C234.941 132.312 233.42 135.099 231.778 138.069C230.136 140.978 228.433 143.857 226.669 146.705C224.905 149.493 223.141 152.039 221.377 154.342C219.674 156.645 218.032 158.493 216.45 159.887C214.869 161.281 213.44 161.978 212.162 161.978Z",
  "M287.8 165.433C285.853 165.433 284.089 164.887 282.508 163.796C280.927 162.766 279.68 161.402 278.767 159.705C277.855 157.948 277.399 156.069 277.399 154.069C277.399 150.312 278.22 146.645 279.862 143.069C281.565 139.493 283.785 136.099 286.522 132.887C289.26 129.675 292.24 126.736 295.464 124.069C298.748 121.342 302.002 119.009 305.226 117.069C308.51 115.13 311.491 113.615 314.167 112.524C316.904 111.433 319.033 110.887 320.553 110.887C322.317 110.887 323.747 111.281 324.841 112.069C325.997 112.796 326.575 113.948 326.575 115.524C326.575 116.009 326.453 116.402 326.21 116.705C327.001 116.887 327.639 117.342 328.126 118.069C328.613 118.796 328.856 119.887 328.856 121.342C328.856 121.948 328.704 123.524 328.4 126.069C328.096 128.615 327.761 131.705 327.396 135.342C327.092 138.978 326.94 142.766 326.94 146.705C326.94 147.312 327.031 147.857 327.214 148.342C327.396 148.766 327.791 148.978 328.4 148.978C330.833 148.978 333.296 148.493 335.79 147.524C338.344 146.493 340.808 145.251 343.18 143.796C345.613 142.281 347.802 140.796 349.749 139.342C351.756 137.827 353.429 136.584 354.767 135.615C356.166 134.584 357.078 134.069 357.504 134.069C359.572 134.069 360.606 135.099 360.606 137.16C360.606 137.705 359.937 138.857 358.599 140.615C357.321 142.312 355.558 144.281 353.307 146.524C351.057 148.705 348.532 150.887 345.734 153.069C342.997 155.19 340.139 156.948 337.158 158.342C334.239 159.736 331.41 160.433 328.673 160.433C325.328 160.433 322.773 159.645 321.01 158.069C319.306 156.493 318.09 154.372 317.36 151.705C316.691 148.978 316.326 145.918 316.265 142.524C313.163 146.948 309.94 150.887 306.594 154.342C303.31 157.736 300.056 160.433 296.832 162.433C293.608 164.433 290.598 165.433 287.8 165.433ZM320.097 119.887C314.136 122.736 308.784 126.009 304.04 129.705C299.295 133.342 295.524 137.16 292.726 141.16C289.989 145.16 288.621 149.009 288.621 152.705C288.621 153.736 289.107 154.251 290.081 154.251C291.236 154.251 292.757 153.584 294.642 152.251C296.589 150.918 298.687 149.16 300.938 146.978C303.188 144.736 305.439 142.251 307.689 139.524C309.94 136.736 312.038 133.887 313.984 130.978C315.931 128.069 317.482 125.281 318.637 122.615C319.063 121.645 319.55 120.736 320.097 119.887Z",
  "M359.011 169.069C356.214 169.069 354.206 168.281 352.99 166.705C351.773 165.13 351.165 162.827 351.165 159.796C351.165 157.009 351.682 153.372 352.716 148.887C353.811 144.342 355.24 139.281 357.004 133.705C358.829 128.069 360.867 122.281 363.117 116.342C365.368 110.342 367.709 104.463 370.142 98.7055C372.575 92.8873 374.947 87.554 377.259 82.7055C378.353 80.5843 379.509 79.1297 380.726 78.3419C381.942 77.554 383.28 77.16 384.74 77.16C386.139 77.16 387.325 77.554 388.298 78.3419C389.271 79.0691 389.758 80.2509 389.758 81.8873C389.758 82.2509 389.271 83.6449 388.298 86.0691C387.325 88.4328 386.048 91.5237 384.466 95.3419C382.885 99.0994 381.151 103.342 379.266 108.069C377.38 112.736 375.495 117.615 373.609 122.705C371.724 127.736 370.021 132.705 368.5 137.615C366.979 142.524 365.763 147.069 364.851 151.251C366.979 148.402 369.26 145.251 371.693 141.796C374.187 138.281 376.711 134.796 379.266 131.342C381.881 127.827 384.436 124.615 386.93 121.705C389.484 118.796 391.856 116.463 394.046 114.705C396.236 112.948 398.152 112.069 399.794 112.069C402.835 112.069 405.268 112.918 407.093 114.615C408.978 116.251 409.921 119.099 409.921 123.16C409.921 125.039 409.556 127.312 408.826 129.978C408.096 132.584 407.214 135.342 406.18 138.251C405.207 141.099 404.356 143.857 403.626 146.524C402.896 149.19 402.531 151.524 402.531 153.524C402.531 154.615 403.048 155.16 404.082 155.16C407.062 155.16 410.073 154.524 413.114 153.251C416.216 151.978 419.166 150.402 421.964 148.524C424.823 146.584 427.408 144.675 429.719 142.796C432.091 140.857 434.007 139.251 435.467 137.978C436.501 137.009 437.444 136.372 438.295 136.069C439.147 135.705 439.938 135.524 440.668 135.524C443.161 135.524 444.408 136.766 444.408 139.251C444.408 139.736 444.317 140.342 444.134 141.069C443.952 141.736 443.374 142.584 442.401 143.615C441.428 144.645 439.968 146.099 438.022 147.978C436.075 149.857 433.794 151.857 431.179 153.978C428.624 156.099 425.827 158.13 422.785 160.069C419.805 161.948 416.733 163.493 413.57 164.705C410.408 165.918 407.336 166.524 404.356 166.524C399.855 166.524 396.388 165.251 393.955 162.705C391.522 160.221 390.305 156.827 390.305 152.524C390.305 149.554 390.914 145.827 392.13 141.342C393.347 136.796 394.715 132.16 396.236 127.433C394.107 129.493 391.887 131.948 389.575 134.796C387.264 137.584 384.922 140.554 382.55 143.705C380.178 146.796 377.836 149.857 375.525 152.887C373.275 155.857 371.115 158.584 369.047 161.069C366.979 163.493 365.094 165.433 363.391 166.887C361.688 168.342 360.228 169.069 359.011 169.069Z",
];

const LOGO_SECONDARY = [
  "M29.0979 77C19.1499 77 11.7955 73.6228 7.03467 66.8684C2.34489 60.114 0 50.6579 0 38.5C0 26.3421 2.34489 16.886 7.03467 10.1316C11.7955 3.37719 19.1499 0 29.0979 0C39.0459 0 46.3648 3.37719 51.0546 10.1316C55.8155 16.886 58.1959 26.3421 58.1959 38.5C58.1959 50.6579 55.8155 60.114 51.0546 66.8684C46.3648 73.6228 39.0459 77 29.0979 77ZM29.0979 64.0956C33.6456 64.0956 36.7721 62.4247 38.4775 59.0831C40.2539 55.6704 41.1421 50.9423 41.1421 44.8989V31.9945C41.1421 26.0222 40.2539 21.3652 38.4775 18.0235C36.7721 14.6108 33.6456 12.9044 29.0979 12.9044C24.5503 12.9044 21.3882 14.6108 19.6118 18.0235C17.9064 21.3652 17.0537 26.0222 17.0537 31.9945V45.0055C17.0537 50.9778 17.9064 55.6704 19.6118 59.0831C21.3882 62.4247 24.5503 64.0956 29.0979 64.0956Z",
  "M82.8821 1.27978V48.4183C82.8821 50.7645 82.9532 52.9331 83.0953 54.9238C83.3085 56.8435 83.7348 58.4788 84.3744 59.8296C85.0849 61.1805 86.1153 62.247 87.4653 63.0291C88.8154 63.7401 90.6629 64.0956 93.0078 64.0956C95.3527 64.0956 97.2002 63.7401 98.5503 63.0291C99.9004 62.247 100.895 61.1805 101.535 59.8296C102.245 58.4788 102.672 56.8435 102.814 54.9238C103.027 52.9331 103.133 50.7645 103.133 48.4183V1.27978H119.121V46.2853C119.121 51.4044 118.766 55.8837 118.055 59.723C117.416 63.5623 116.137 66.7618 114.218 69.3213C112.3 71.8809 109.635 73.8006 106.224 75.0803C102.814 76.3601 98.4082 77 93.0078 77C87.6075 77 83.2019 76.3601 79.7912 75.0803C76.3804 73.8006 73.7158 71.8809 71.7972 69.3213C69.8787 66.7618 68.5641 63.5623 67.8535 59.723C67.214 55.8837 66.8943 51.4044 66.8943 46.2853V1.27978H82.8821Z",
  "M155.745 77C149.492 77 144.056 75.9691 139.438 73.9072C134.819 71.8453 131.088 69.0369 128.246 65.482L137.519 55.2438C140.219 58.2299 143.168 60.434 146.366 61.856C149.634 63.2779 152.938 63.9889 156.278 63.9889C160.115 63.9889 163.029 63.1357 165.018 61.4294C167.008 59.723 168.003 57.2701 168.003 54.0706C168.003 51.44 167.221 49.4492 165.658 48.0983C164.166 46.7475 161.607 45.7876 157.984 45.2188L150.203 43.9391C143.523 42.8015 138.691 40.3486 135.707 36.5803C132.723 32.741 131.23 28.084 131.23 22.6094C131.23 15.4284 133.575 9.88273 138.265 5.9723C142.955 1.99077 149.528 0 157.984 0C163.739 0 168.749 0.888734 173.012 2.6662C177.276 4.44367 180.722 6.86103 183.351 9.91828L174.291 20.0499C172.302 17.8458 169.957 16.1394 167.257 14.9307C164.556 13.651 161.501 13.0111 158.09 13.0111C150.913 13.0111 147.325 15.9617 147.325 21.8629C147.325 24.4224 148.107 26.3421 149.67 27.6219C151.304 28.9017 153.933 29.8615 157.557 30.5014L165.338 31.8878C171.378 32.9543 176.032 35.2295 179.301 38.7133C182.569 42.1971 184.204 46.8897 184.204 52.7909C184.204 56.2747 183.6 59.5097 182.392 62.4958C181.184 65.4109 179.372 67.9705 176.956 70.1745C174.54 72.3075 171.555 73.9783 168.003 75.187C164.521 76.3957 160.435 77 155.745 77Z",
  "M219.655 77C213.402 77 207.966 75.9691 203.347 73.9072C198.729 71.8453 194.998 69.0369 192.156 65.482L201.429 55.2438C204.129 58.2299 207.078 60.434 210.276 61.856C213.544 63.2779 216.848 63.9889 220.188 63.9889C224.025 63.9889 226.938 63.1357 228.928 61.4294C230.918 59.723 231.912 57.2701 231.912 54.0706C231.912 51.44 231.131 49.4492 229.568 48.0983C228.075 46.7475 225.517 45.7876 221.893 45.2188L214.113 43.9391C207.433 42.8015 202.601 40.3486 199.617 36.5803C196.633 32.741 195.14 28.084 195.14 22.6094C195.14 15.4284 197.485 9.88273 202.175 5.9723C206.865 1.99077 213.438 0 221.893 0C227.649 0 232.659 0.888734 236.922 2.6662C241.185 4.44367 244.632 6.86103 247.261 9.91828L238.201 20.0499C236.211 17.8458 233.867 16.1394 231.166 14.9307C228.466 13.651 225.411 13.0111 222 13.0111C214.823 13.0111 211.235 15.9617 211.235 21.8629C211.235 24.4224 212.016 26.3421 213.58 27.6219C215.214 28.9017 217.843 29.8615 221.467 30.5014L229.248 31.8878C235.288 32.9543 239.942 35.2295 243.211 38.7133C246.479 42.1971 248.114 46.8897 248.114 52.7909C248.114 56.2747 247.51 59.5097 246.302 62.4958C245.094 65.4109 243.282 67.9705 240.866 70.1745C238.45 72.3075 235.465 73.9783 231.912 75.187C228.431 76.3957 224.345 77 219.655 77Z",
  "M299.126 75.7202L294.437 57.8033H274.079L269.496 75.7202H253.295L273.439 1.27978H296.036L316.18 75.7202H299.126ZM284.737 16.7438H283.885L276.637 44.8989H291.985L284.737 16.7438Z",
  "M362.61 42.5526L363.463 21.7562H362.503L348.647 60.0429L334.791 21.7562H333.832L334.685 42.5526V75.7202H320.828V1.27978H339.694L348.86 26.3421H349.713L358.88 1.27978H376.466V75.7202H362.61V42.5526Z",
  "M426.946 75.7202L422.256 57.8033H401.899L397.315 75.7202H381.114L401.259 1.27978H423.855L444 75.7202H426.946ZM412.557 16.7438H411.704L404.457 44.8989H419.805L412.557 16.7438Z",
];

function buildSeal() {
  const count = 160;
  const pts: string[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const r = 9.6 + 1.4 * Math.cos(8 * t);
    pts.push(`${(12 + r * Math.cos(t)).toFixed(2)} ${(12 + r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

const SEAL = buildSeal();

function readClock() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: TZ,
  }).format(now);
  const tz =
    new Intl.DateTimeFormat("en-GB", { timeZone: TZ, timeZoneName: "short" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "";
  return { time, tz };
}

function useClock() {
  const [clock, setClock] = useState({ time: "--:--", tz: "" });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setClock(readClock());
      timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return clock;
}

function scrollToContact(e: React.MouseEvent) {
  const el = document.getElementById("contact");
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
}

function Icon({ d, className = "h-4 w-4" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function Hand({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${hand.className} pointer-events-none select-none whitespace-nowrap font-bold ${className}`}>
      {children}
    </span>
  );
}

type DoodleProps = { className?: string; preserveAspectRatio?: string };

function Doodle({
  className = "",
  viewBox,
  preserveAspectRatio,
  children,
}: DoodleProps & { viewBox: string; children: React.ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none ${className}`}
    >
      {children}
    </svg>
  );
}

function ArrowCurve({ className = "", preserveAspectRatio }: DoodleProps) {
  return (
    <Doodle className={className} viewBox="0 0 52 20" preserveAspectRatio={preserveAspectRatio}>
      <path d="M4 16C20 18 38 14 48 4" />
      <path d="M36.4 7.1 48 4 44.9 15.6" />
    </Doodle>
  );
}

function ArrowBack({ className = "", preserveAspectRatio }: DoodleProps) {
  return (
    <Doodle className={className} viewBox="0 0 52 28" preserveAspectRatio={preserveAspectRatio}>
      <path d="M50 4C32 0 12 6 5 23" />
      <path d="M14.8 16.1 5 23 3.9 11" />
    </Doodle>
  );
}

function Sparkle({ className = "", preserveAspectRatio }: DoodleProps) {
  return (
    <Doodle className={className} viewBox="0 0 24 24" preserveAspectRatio={preserveAspectRatio}>
      <path d="M12 2c.8 5.5 3.5 8.2 10 10-6.5 1.8-9.2 4.5-10 10-.8-5.5-3.5-8.2-10-10 6.5-1.8 9.2-4.5 10-10z" />
    </Doodle>
  );
}

function Squiggle({ className = "", preserveAspectRatio }: DoodleProps) {
  return (
    <Doodle className={className} viewBox="0 0 76 14" preserveAspectRatio={preserveAspectRatio}>
      <path d="M2 7C8 1 12 1 17 7S27 13 32 7 42 1 47 7s10 6 15 0 8-5 12-2" />
    </Doodle>
  );
}

function Cross({ className, mid = false }: { className: string; mid?: boolean }) {
  const top = className.includes("-top-");
  const left = className.includes("-left-");
  if (mid) {
    return (
      <span
        aria-hidden
        className={`pointer-events-none absolute z-20 block h-[13px] w-[13px] ${
          left ? "-left-px" : "-right-px"
        } -top-[7px]`}
      >
        <span className={`absolute inset-y-0 w-px bg-[var(--main)] ${left ? "left-0" : "right-0"}`} />
        <span className={`absolute top-[6px] h-px w-full bg-[var(--main)]`} />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 block h-3 w-3 border-[var(--main)] ${
        top ? "-top-px border-t" : "-bottom-px border-b"
      } ${left ? "-left-px border-l" : "-right-px border-r"}`}
    />
  );
}

function Block({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative border-t ${LINE} ${className}`}>
      <Cross mid className="-left-[6.5px] -top-[6.5px]" />
      <Cross mid className="-right-[6.5px] -top-[6.5px]" />
      {children}
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-label="Oussama Fannah"
      viewBox="0 0 445 173"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-auto ${className}`}
    >
      {LOGO_MAIN.map((d, i) => (
        <path key={`m${i}`} d={d} fill="var(--main)" />
      ))}
      {LOGO_SECONDARY.map((d, i) => (
        <path key={`s${i}`} d={d} fill="var(--foreground)" />
      ))}
    </svg>
  );
}

function VerifiedBadge() {
  return (
    <svg viewBox="0 0 24 24" className="h-[24px] w-[24px] shrink-0" role="img" aria-label="Verified">
      <path d={SEAL} fill="var(--main)" />
      <path
        d="m7.6 12.3 2.9 2.9 5.9-6.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const LocalTime = memo(function LocalTime() {
  const { time } = useClock();
  return <span className="tabular-nums">{time}</span>;
});

const Banner = memo(function Banner() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    setSrc(BANNERS[Math.floor(Math.random() * BANNERS.length)]);
  }, []);

  const next = () => {
    const pool = BANNERS.filter((b) => b !== src);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const img = new window.Image();
    img.onload = () => setSrc(pick);
    img.onerror = () => setSrc(pick);
    img.src = pick;
  };

  const dark = src !== null && DARK_HAND.has(src);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Change banner"
      onClick={next}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          next();
        }
      }}
      className="relative aspect-[3/1] w-full cursor-pointer select-none overflow-hidden bg-[var(--foreground)]/[0.06] outline-none"
    >
      <div className={`absolute inset-0 bg-[var(--foreground)]/[0.12] ${src ? "" : "animate-pulse"}`} />
      <AnimatePresence initial={false}>
        {src && (
          <motion.div
            key={src}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.999, transition: { duration: 0.7 } }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
      <div
        className={`pointer-events-none absolute left-4 top-3 flex items-center gap-1.5 transition-colors duration-500 sm:left-10 sm:top-6 sm:gap-2 ${
          dark ? "text-black" : "text-white/85"
        }`}
      >
        <Sparkle className="h-4 w-4 sm:h-5 sm:w-5" />
        <Hand className="-rotate-3 text-xl sm:text-3xl">hello, world!</Hand>
      </div>
    </div>
  );
});

const Avatar = memo(function Avatar({ className = "relative -mt-20 h-40 w-40 shrink-0" }: { className?: string }) {
  return (
    <div className={className}>
      <div
        className="h-full w-full rounded-full p-[3px]"
        style={{ background: "conic-gradient(from 200deg, var(--main), var(--secondary), var(--main))" }}
      >
        <div className="h-full w-full rounded-full bg-[var(--background)] p-[4px]">
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black">
            <span className="select-none text-3xl font-black tracking-tighter text-white sm:text-5xl">
              {PROFILE.initials}
            </span>
            {PROFILE.avatarSrc && (
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${PROFILE.avatarSrc})` }} />
            )}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-full ml-2 hidden items-end gap-1 sm:flex text-[var(--secondary)] sm:ml-3 sm:-bottom-3">
        <ArrowBack className="h-6 w-8 shrink-0 sm:h-7 sm:w-10" />
        <Hand className="-rotate-6 text-xl sm:text-2xl">that&apos;s me!</Hand>
      </div>
    </div>
  );
});

function HireMeButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#contact"
      onClick={scrollToContact}
      aria-label="Let's talk"
      className={`group inline-flex items-center rounded-full bg-[var(--foreground)] font-medium text-[var(--background)] transition-colors duration-300 hover:bg-[var(--blush)] hover:text-[#131313] ${
        compact ? "h-10 gap-2 pl-4 pr-1 text-[12px]" : "h-12 gap-2.5 pl-6 pr-1.5 text-[13px]"
      }`}
    >
      Let&apos;s talk
      <span
        className={`flex items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] transition-transform duration-300 group-hover:rotate-45 ${
          compact ? "h-8 w-8" : "h-9 w-9"
        }`}
      >
        <Icon d={ICONS.arrow} />
      </span>
    </a>
  );
}

type ViewTransitionDoc = {
  startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);

  const onClick = () => {
    const el = ref.current;
    const doc = document as unknown as ViewTransitionDoc;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !doc.startViewTransition || reduce) {
      toggle();
      return;
    }
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const t = doc.startViewTransition(() => {
      flushSync(() => toggle());
    });
    t.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 850, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
    t.finished.finally(() => root.classList.remove("theme-switching"));
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label="Toggle theme"
      suppressHydrationWarning
      className={`flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--foreground)]/[0.08] text-[var(--foreground)] transition-colors duration-200 hover:bg-[var(--foreground)]/[0.16] ${
        compact ? "h-10 w-10" : "h-12 w-12"
      }`}
    >
      <span suppressHydrationWarning>{theme === "dark" ? <SunIcon /> : <MoonIcon />}</span>
    </button>
  );
}

function SectionLabel({
  n,
  title,
  className = "",
  muted = false,
}: {
  n: string;
  title: string;
  className?: string;
  muted?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] ${
        muted ? "text-[var(--foreground)]/45" : "text-[var(--main)]"
      } ${className}`}
    >
      <span>{n}</span>
      <span>{title}</span>
    </div>
  );
}

function Marker({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        background:
          "linear-gradient(transparent 58%, color-mix(in srgb, var(--main) 38%, transparent) 58% 92%, transparent 92%)",
      }}
    >
      {children}
    </span>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-[var(--foreground)]">{children}</span>;
}

function Bio() {
  return (
    <Block>
      <div className="flex flex-col gap-6 px-5 pb-10 pt-8 sm:gap-8 sm:px-10 sm:pb-14 sm:pt-12">
        <div className="flex items-center justify-between gap-3">
          <SectionLabel n="01" title="About" muted={false} />
          <span className="flex items-center gap-1.5 text-[var(--secondary)]">
            <Hand className="-rotate-2 text-xl sm:text-2xl">nice to meet you :)</Hand>
            <Sparkle className="hidden h-4 w-4 sm:block" />
          </span>
        </div>

        <div className="relative max-w-3xl">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-1 -top-6 hidden select-none sm:block font-serif text-[64px] font-black leading-none text-[var(--main)] sm:-left-2 sm:-top-7 sm:text-[80px]"
          >
            &ldquo;
          </span>
          <h2 className="relative text-[clamp(22px,2.5vw,32px)] sm:pt-4 font-black leading-[1.25] tracking-tight text-[var(--foreground)]">
            I build the whole product, <span className="text-[var(--foreground)]/45">not just a slice of it.</span>
          </h2>
        </div>

        <div className="max-w-3xl">
          <p lang="en" className="hyphens-auto text-justify text-[14px] font-light leading-[1.8] text-[var(--foreground)]/65 sm:text-left sm:text-[15px] sm:hyphens-none">
            Self-driven engineer from Morocco. Coding since 2022, I&apos;ve worked on <Marker>20+ projects</Marker>, from
            interfaces people use every day to the backends behind them. A frontend that feels instant, an API that&apos;s
            easy to reason about, a database that doesn&apos;t surprise you six months later. I&apos;d rather ship
            something simple that works than something clever that breaks.
          </p>
        </div>
      </div>
    </Block>
  );
}

type Tech = (typeof stacks)["frontend"][number];

const rows: Tech[][] = [
  [...stacks.frontend, ...stacks.backend],
  [...stacks.database, ...stacks.tools],
];

const Marquee = memo(function Marquee({ items, reverse = false }: { items: Tech[]; reverse?: boolean }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="stk-row overflow-hidden" style={{ maskImage: MASK, WebkitMaskImage: MASK }}>
      <div className={`stk-track ${reverse ? "rev" : ""}`}>
        {loop.map((t, i) => (
          <div
            key={`${t.name}-${i}`}
            aria-hidden={i >= items.length}
            className={`stk-mono mr-9 flex h-10 shrink-0 items-center gap-2.5 text-[var(--foreground)]/55 transition-colors duration-300 hover:text-[var(--foreground)]`}
          >
            {t.svg}
            <span className="whitespace-nowrap text-[12px]">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

function StackCarousel() {
  return (
    <Block>
      <div className="flex items-center justify-between px-5 pb-6 pt-8 sm:px-10">
        <SectionLabel n="02" title="Stack" />
        <div className="flex items-center gap-2 text-[var(--secondary)]">
          <Hand className="rotate-2 text-xl sm:text-2xl">my daily toolbox</Hand>
          <Squiggle className="hidden h-3 w-16 sm:block" />
        </div>
      </div>
      <div className="flex flex-col gap-3 pb-9">
        <Marquee items={rows[0]} />
        <Marquee items={rows[1]} reverse />
      </div>
    </Block>
  );
}

function Fade({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

let introPlayed = false;

function useIntro() {
  const [intro] = useState(() => !introPlayed);

  useEffect(() => {
    if (!intro) return;
    introPlayed = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    const body = document.body;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    const t = window.setTimeout(() => {
      html.style.overflow = "";
      body.style.overflow = "";
    }, 1600);
    return () => {
      window.clearTimeout(t);
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [intro]);

  return intro;
}

export default function Hero() {
  const intro = useIntro();

  return (
    <section className={`relative border-b ${LINE}`}>
      <style>{CSS}</style>
      <div
        className={`hero-bar pointer-events-none relative overflow-hidden border-b border-dashed border-[var(--foreground)]/25 ${intro ? "hero-intro" : ""}`}
        style={{ height: "var(--bar)" }}
      >
        <div className={`relative mx-auto h-full w-[calc(100%-1.5rem)] max-w-5xl border-x border-dashed sm:w-[calc(100%-3rem)] ${LINE}`}>
          <div
            className="hero-logo absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ top: "calc(var(--bar) / 2 - 4px)" }}
          >
            <Logo className="h-6 sm:h-7" />
          </div>
        </div>
      </div>

      <div
        id="me"
        className={`relative mx-auto w-[calc(100%-1.5rem)] max-w-5xl scroll-mt-16 border-x sm:scroll-mt-24 border-dashed sm:w-[calc(100%-3rem)] ${LINE}`}
      >
        <Cross className="-left-[6.5px] -top-[6.5px]" />
        <Cross className="-right-[6.5px] -top-[6.5px]" />
        <Cross className="-bottom-[6.5px] -left-[6.5px]" />
        <Cross className="-bottom-[6.5px] -right-[6.5px]" />

        <Fade>
          <Banner />
        </Fade>

        <div className="relative px-5 sm:px-10">
          <div className="hidden sm:block">
            <Fade delay={0.12}>
              <div className="flex items-end justify-between gap-4">
                <Avatar />
                <div className="relative flex items-center gap-2.5 pb-3">
                  <div className="absolute right-full top-1/2 mr-4 hidden -translate-y-1/2 items-end gap-1 text-[var(--secondary)] md:flex">
                    <Hand className="-rotate-6 text-2xl">psst, hire me</Hand>
                    <ArrowCurve className="-mt-4 h-8 w-11" />
                  </div>
                  <HireMeButton />
                  <ThemeToggle />
                </div>
              </div>
            </Fade>

            <Fade delay={0.24}>
              <div className="mt-5 flex flex-col gap-1">
                <div className="flex flex-wrap items-end gap-2">
                  <h1 className="text-[clamp(28px,4vw,42px)] font-black leading-none tracking-tight text-[var(--foreground)]">
                    {PROFILE.name}
                  </h1>
                  <span className="mb-[3px] flex"><VerifiedBadge /></span>
                </div>
                <span className="text-[14px] text-[var(--foreground)]/45">{PROFILE.handle}</span>
              </div>
            </Fade>

            <Fade delay={0.32}>
              <p className="mt-4 max-w-2xl text-[15px] font-light leading-relaxed text-[var(--foreground)]/75">
                <span className="font-medium text-[var(--secondary)]">{PROFILE.headline}.</span> {PROFILE.tagline}
              </p>
            </Fade>

            <Fade delay={0.4}>
              <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[var(--foreground)]/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICONS.pin} />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICONS.clock} />
                    <LocalTime /> local time
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICONS.calendar} />
                    {PROFILE.joined}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[var(--foreground)]/50">
                  {stats.map((s) => (
                    <span key={s.label} className="inline-flex items-center gap-1.5">
                      <span className="font-semibold tabular-nums text-[var(--foreground)]">{s.value}</span>
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>
            </Fade>

            <div className="h-8" />
          </div>

          <div className="sm:hidden">
            <Fade delay={0.12}>
              <div className="flex justify-center">
                <Avatar className="relative -mt-8 h-20 w-20 shrink-0" />
              </div>
            </Fade>

            <Fade delay={0.24}>
              <div className="mt-3 flex flex-col items-center gap-1 text-center">
                <div className="flex items-end justify-center gap-1.5">
                  <h1 className="text-[26px] font-black leading-none tracking-tight text-[var(--foreground)]">
                    {PROFILE.name}
                  </h1>
                  <span className="mb-[2px] flex scale-90"><VerifiedBadge /></span>
                </div>
                <span className="text-[13px] text-[var(--foreground)]/45">{PROFILE.handle}</span>
                <p className="mt-2 max-w-xs text-[14px] font-light leading-[1.7] text-[var(--foreground)]/70">
                  <span className="font-medium text-[var(--secondary)]">{PROFILE.headline}.</span> {PROFILE.tagline}
                </p>
              </div>
            </Fade>

            <Fade delay={0.32}>
              <div className="mt-5 flex items-center justify-center gap-2">
                <HireMeButton compact />
                <ThemeToggle compact />
              </div>
            </Fade>

            <Fade delay={0.4}>
              <div className="mt-5 flex flex-col items-center gap-2.5 pb-6 text-[13px] text-[var(--foreground)]/50">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICONS.pin} />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICONS.clock} />
                    <LocalTime /> local time
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon d={ICONS.calendar} />
                    {PROFILE.joined}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                  {stats.map((s) => (
                    <span key={s.label} className="inline-flex items-center gap-1.5">
                      <span className="font-semibold tabular-nums text-[var(--foreground)]">{s.value}</span>
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>
            </Fade>
          </div>
        </div>

        <Fade delay={0.5}>
          <Bio />
        </Fade>
        <Fade delay={0.62}>
          <StackCarousel />
        </Fade>
      </div>
    </section>
  );
}