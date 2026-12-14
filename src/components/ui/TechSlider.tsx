import type { ReactNode } from 'react';
import { FadeIn } from '@/components/ui/FadeIn';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface TechItem {
  readonly name: string;
  readonly category: string;
  readonly icon: ReactNode;
}

const TECH_ITEMS: readonly TechItem[] = [
  {
    name: 'React',
    category: 'UI · Producción',
    icon: (
      <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#61DAFB] dark:fill-slate-400"
        aria-hidden="true"
      >
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    category: 'SSR · Base académica',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-slate-950 dark:fill-slate-400 dark:group-hover:fill-white"
        aria-hidden="true"
      >
        <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.1462 2.351-7.2838 5.4248C2.9993 8.0491 2.7278 10.1698 2.9285 12.3456c.3325 3.6042 2.2338 6.7304 5.2612 8.5696 3.4386 2.0897 7.5157 2.0879 10.9559-.0046 2.2338-1.3634 4.0061-3.3876 4.8791-5.8478.2179-.6147.3438-1.1999.4225-1.8814.0682-.5856.099-1.1858.0776-1.7859-.2135-5.9099-4.5468-11.093-10.4047-11.3911C11.8952.0031 11.7096 0 11.5725 0zm-.0772 1.2937c4.7627.2396 8.7373 3.8953 9.2066 8.6277.1177 1.1902.0485 2.2923-.2082 3.3791-.0845.3534-.1117.4581-.1648.6378-.3374 1.1444-.9338 2.1912-1.7213 3.0457-.2232.242-.3665.3906-.6004.6021-1.0164.921-2.2217 1.5956-3.5446 1.9783-.6047.1751-1.1887.2756-1.8247.3137-.1994.0119-.622.0141-.8321.0045-3.8047-.1744-7.0319-2.8773-7.7256-6.5603-.1297-.6889-.1807-1.3415-.1612-2.063.0312-1.1637.2529-2.2272.6622-3.2204.6878-1.6695 1.8542-3.0364 3.3623-3.9413.5874-.3528 1.2284-.6145 1.8994-.7756.5794-.1394 1.2185-.2074 1.8247-.2123.0578-.0005.1155-.0004.1732 0z" />
        <path d="M15.2368 7.6753h-1.2897v6.1875h1.2897v-3.7697l3.0471 4.5752c.1208.1763.2086.2539.3041.2539.1197 0 .1938-.09.1938-.2267v-7.019c0-.1367-.0741-.2267-.1938-.2267h-.0941l-3.2571 4.8316V7.6753z" />
      </svg>
    ),
  },
  {
    name: 'Angular',
    category: 'Prototipado & Dev',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#DD0031] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M12 2L2.5 5.4l1.45 12.56L12 22l8.05-4.04L21.5 5.4 12 2zm0 2.24l6.04 13.45h-2.25l-1.22-3.05H9.43l-1.22 3.05H5.96L12 4.24zm0 4.3l-1.82 4.38h3.64L12 8.54z" />
      </svg>
    ),
  },
  {
    name: 'Vue',
    category: 'UI · Producción',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#4FC08D] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M19.197 1.608h-3.688L12 7.685 8.491 1.608H1.5l10.5 18.184L22.5 1.608h-3.303zM4.94 3.608h2.393L12 11.693l4.667-8.085h2.393L12 15.838 4.94 3.608z" />
      </svg>
    ),
  },
  {
    name: 'Svelte',
    category: 'UI · Base académica',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#FF3E00] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M18.67 2.86a5.28 5.28 0 0 0-7.24-1.58L6.16 4.65a4.85 4.85 0 0 0-2.19 3.31 4.98 4.98 0 0 0 .52 3.03 4.8 4.8 0 0 0-.77 2.13 5.14 5.14 0 0 0 .93 3.74 5.28 5.28 0 0 0 7.24 1.58l5.27-3.37a4.85 4.85 0 0 0 2.19-3.31 4.98 4.98 0 0 0-.52-3.03 4.8 4.8 0 0 0 .77-2.13 5.14 5.14 0 0 0-.93-3.74zm-2.51 9.04l-5.27 3.37a2.88 2.88 0 0 1-3.95-.86 2.74 2.74 0 0 1-.49-2.01 2.4 2.4 0 0 1 .2-.69l.15-.33.3.22a5.5 5.5 0 0 0 1.65.81l.16.05-.01.16a1.1 1.1 0 0 0 .2.76 1.15 1.15 0 0 0 1.58.34l5.27-3.37a1.07 1.07 0 0 0 .48-.73 1.13 1.13 0 0 0-.2-.83 1.15 1.15 0 0 0-1.58-.34l-2.01 1.29a3.5 3.5 0 0 1-4.8-1.05 3.35 3.35 0 0 1-.6-2.45 3.24 3.24 0 0 1 1.46-2.21l5.27-3.37a2.88 2.88 0 0 1 3.95.86 2.74 2.74 0 0 1 .49 2.01 2.4 2.4 0 0 1-.2.69l-.15.33-.3-.22a5.5 5.5 0 0 0-1.65-.81l-.16-.05.01-.16a1.1 1.1 0 0 0-.2-.76 1.15 1.15 0 0 0-1.58-.34L8.05 6.81a1.07 1.07 0 0 0-.48.73 1.13 1.13 0 0 0 .2.83 1.15 1.15 0 0 0 1.58.34l2.01-1.29a3.5 3.5 0 0 1 4.8 1.05 3.35 3.35 0 0 1 .6 2.45 3.24 3.24 0 0 1-1.46 2.21z" />
      </svg>
    ),
  },
  {
    name: 'Astro',
    category: 'Estático · Base',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#FF5D01] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M8.36 17.56c-.76-.7-.98-2.16-.67-3.21.55.66 1.32.87 2.11.99 1.23.18 2.44.11 3.59-.44.13-.06.25-.15.4-.24.11.31.14.63.1.96-.1.79-.5 1.4-1.15 1.86-.26.19-.54.35-.81.53-.83.56-1.05 1.22-.74 2.18.02.07.05.13.08.23-.44-.19-.76-.48-1-.87-.25-.41-.36-.88-.37-1.36-.01-.31-.01-.62-.05-.93-.08-.65-.4-.95-.97-.97-.55-.02-.95.28-1.02.83-.01.14-.01.28-.02.43-.2-.04-.35-.11-.48-.2zM14.37 2h-4.74c-.33 0-.62.21-.73.53L4.4 15.8c.95-.52 1.98-.88 3.04-1.1l2.44-7.4c.16-.48.62-.8 1.12-.8s.96.32 1.12.8l2.44 7.4c1.06.22 2.09.58 3.04 1.1L15.1 2.53c-.11-.32-.4-.53-.73-.53z" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    category: 'Core · Producción',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#3178C6] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.14a4.925 4.925 0 0 0-1.228-.435 8.68 8.68 0 0 0-1.59-.135c-.576 0-1.05.088-1.422.264-.372.176-.558.47-.558.882 0 .28.108.505.324.676.216.17.54.32.972.45l.94.276c1.048.314 1.81.72 2.286 1.216.476.496.714 1.17.714 2.022 0 1.16-.406 2.04-1.218 2.64-.812.6-1.964.9-3.456.9-1.32 0-2.43-.15-3.33-.45v-2.22c.96.42 1.992.63 3.096.63.6 0 1.08-.1 1.44-.3.36-.2.54-.5.54-.9 0-.32-.12-.56-.36-.72-.24-.16-.6-.3-1.08-.42l-.96-.24c-.96-.24-1.68-.6-2.16-1.08-.48-.48-.72-1.14-.72-1.98 0-1.02.36-1.8 1.08-2.34.72-.54 1.74-.81 3.06-.81zm-9.108.15h7.62v2.22h-2.58v8.22h-2.52V12.12h-2.52z" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    category: 'Estilos · Producción',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#06B6D4] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
      </svg>
    ),
  },
  {
    name: 'Vite',
    category: 'Build · Producción',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#646CFF] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M23.16 3.55L12.66 22.3c-.29.52-1.03.52-1.32 0L.84 3.55c-.32-.57.16-1.26.8-1.15l10.27 1.83c.12.02.24.02.36 0l10.09-1.83c.64-.11 1.12.58.8 1.15zM16.17 2.2l-5.7 1.11c-.18.04-.32.19-.34.37l-.7 5.93c-.03.27.22.49.48.43l1.59-.37c.3-.07.57.19.51.49l-.47 2.31c-.07.31.22.58.53.49l.98-.3c.3-.09.59.18.52.49l-.75 3.63c-.05.23.26.36.39.17l.08-.13 4.82-9.62c.08-.16-.06-.34-.24-.31l-1.64.32c-.31.06-.58-.22-.49-.53l1.07-3.7c.09-.3-.18-.58-.49-.51z" />
      </svg>
    ),
  },
  {
    name: 'HTML5 / CSS3',
    category: 'Estándares · Principal',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#E34F26] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M1.5 0h21l-1.91 21.56L12 24l-8.59-2.44L1.5 0zm17.09 4.42H5.41l.36 4.02h8.48l-.3 3.31H8.06l.28 3.18L12 16l3.66-1.07.49-5.54H6.16l-.15-1.69h12.35l.23-3.28z" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    category: 'Backend · Base',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#5FA04E] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M11.998 1.5a1.5 1.5 0 0 0-.75.2L3.548 6.145a1.5 1.5 0 0 0-.75 1.3v8.89a1.5 1.5 0 0 0 .75 1.3l7.7 4.445a1.5 1.5 0 0 0 1.5 0l7.7-4.445a1.5 1.5 0 0 0 .75-1.3v-8.89a1.5 1.5 0 0 0-.75-1.3L12.748 1.7a1.5 1.5 0 0 0-.75-.2zm.002 4.35c2.29 0 3.74 1.01 3.84 2.81h-1.88c-.1-.81-.76-1.26-1.92-1.26-1.15 0-1.86.44-1.86 1.15 0 .64.48.95 2.09 1.21 2.41.39 3.63 1.11 3.63 2.86 0 1.84-1.48 2.98-3.84 2.98-2.48 0-4.01-1.09-4.12-2.99h1.91c.13.94.91 1.43 2.24 1.43 1.24 0 1.94-.46 1.94-1.23 0-.69-.5-1.01-2.21-1.29-2.36-.39-3.54-1.09-3.54-2.81 0-1.73 1.42-2.86 3.72-2.86z" />
      </svg>
    ),
  },
  {
    name: 'Express',
    category: 'API · Base',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-slate-950 dark:fill-slate-400 dark:group-hover:fill-white"
        aria-hidden="true"
      >
        <path d="M24 18.588a1.529 1.529 0 0 1-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 0 1-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 0 1 1.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 0 1 1.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 0 0 0 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 0 0 2.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 0 1-2.589 3.957 6.272 6.272 0 0 1-7.306-.933 6.575 6.575 0 0 1-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 0 1 0 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z" />
      </svg>
    ),
  },
  {
    name: 'Cloudflare Workers',
    category: 'Edge · Producción',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F38020] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M16.509 16.447c.147-.507.09-.976-.16-1.321-.231-.317-.614-.503-1.08-.525l-8.803-.114a.18.18 0 0 1-.146-.077.185.185 0 0 1-.024-.163.237.237 0 0 1 .209-.156l8.884-.115c1.053-.048 2.195-.902 2.596-1.946l.507-1.32a.394.394 0 0 0 .017-.213C17.926 7.89 15.616 6 12.86 6c-2.548 0-4.716 1.647-5.493 3.937a2.52 2.52 0 0 0-1.76-.491c-1.179.118-2.126 1.07-2.238 2.25a2.58 2.58 0 0 0 .068.867C1.508 12.62 0 14.2 0 16.14c0 .172.013.341.036.508a.198.198 0 0 0 .195.171h15.963a.245.245 0 0 0 .234-.175l.08-.197zM19.354 11.454c-.082 0-.163.003-.244.008a.157.157 0 0 0-.139.11l-.346 1.196c-.148.507-.09.976.16 1.321.23.318.613.503 1.079.525l1.884.114c.06.004.112.035.145.077.033.046.042.104.024.163a.237.237 0 0 1-.209.156l-1.958.114c-1.058.049-2.2.903-2.6 1.947l-.141.367c-.026.07.024.144.098.144h6.736a.184.184 0 0 0 .178-.135A4.642 4.642 0 0 0 24 16.101c0-2.566-2.08-4.647-4.646-4.647z" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    category: 'UI/UX · Principal',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F24E1E] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.043 3.019 1.665 0 3.019-1.355 3.019-3.019v-3.019H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
      </svg>
    ),
  },
  {
    name: 'Adobe Photoshop',
    category: 'Visual · Principal',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#31A8FF] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M4.25 1h15.5A3.25 3.25 0 0 1 23 4.25v15.5A3.25 3.25 0 0 1 19.75 23H4.25A3.25 3.25 0 0 1 1 19.75V4.25A3.25 3.25 0 0 1 4.25 1zm1.8 6.4v9.2h1.95v-3.1h1.32c2.16 0 3.55-1.17 3.55-3.05 0-1.85-1.36-3.05-3.55-3.05H6.05zm1.95 1.62h1.2c1.04 0 1.68.52 1.68 1.43 0 .93-.64 1.45-1.68 1.45H8V9.02zm8.24 7.73c1.66 0 2.79-.82 2.79-2.1 0-1.08-.68-1.68-2.2-2.03-.94-.22-1.26-.4-1.26-.78 0-.4.38-.66.99-.66.66 0 1.32.22 1.88.58l.56-1.45c-.6-.38-1.46-.6-2.4-.6-1.64 0-2.75.87-2.75 2.13 0 1.07.69 1.67 2.16 2.01.95.22 1.3.42 1.3.82 0 .42-.4.68-1.07.68-.75 0-1.56-.28-2.18-.7l-.6 1.48c.66.44 1.66.62 2.78.62z" />
      </svg>
    ),
  },
  {
    name: 'Adobe XD',
    category: 'Prototipado · Principal',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#FF61F6] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M4.25 1h15.5A3.25 3.25 0 0 1 23 4.25v15.5A3.25 3.25 0 0 1 19.75 23H4.25A3.25 3.25 0 0 1 1 19.75V4.25A3.25 3.25 0 0 1 4.25 1zm1.35 6.4l2.74 4.53-2.9 4.67h2.17l1.82-3.22 1.84 3.22h2.2l-2.91-4.7 2.74-4.5h-2.14l-1.69 3.04-1.68-3.04H5.6zm11.27-.24v2.92a2.95 2.95 0 0 0-1.27-.27c-1.88 0-3.22 1.43-3.22 3.47 0 2.05 1.29 3.47 3.16 3.47.69 0 1.32-.24 1.78-.72l.14.57h1.68V7.16h-2.27zm-1.15 4.26c.48 0 .89.18 1.15.49v2.75a1.52 1.52 0 0 1-1.14.48c-.94 0-1.54-.73-1.54-1.86 0-1.12.6-1.86 1.53-1.86z" />
      </svg>
    ),
  },
  {
    name: 'Illustrator',
    category: 'Vectorial · Principal',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#FF9A00] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M4.25 1h15.5A3.25 3.25 0 0 1 23 4.25v15.5A3.25 3.25 0 0 1 19.75 23H4.25A3.25 3.25 0 0 1 1 19.75V4.25A3.25 3.25 0 0 1 4.25 1zm4.68 6.4L5.64 16.6h2.04l.66-2.06h3.07l.67 2.06h2.09L10.87 7.4H8.93zm.97 2.2l1.02 3.31H8.88l1.02-3.31zm5.79-2.42a1.12 1.12 0 1 0 0 2.24 1.12 1.12 0 0 0 0-2.24zm-.97 3.22v6.2h1.94v-6.2h-1.94z" />
      </svg>
    ),
  },
];

function TechCard({ item }: { item: TechItem }) {
  return (
    <div className="group flex shrink-0 items-center gap-3.5 px-2 py-2">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-xs transition-colors duration-200 group-hover:border-slate-300 dark:border-slate-800 dark:bg-[#111827] dark:shadow-none dark:group-hover:border-slate-700">
        {item.icon}
      </div>
      <div className="text-left">
        <p className="text-sm font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
          {item.name}
        </p>
        <p className="font-mono text-[11px] text-slate-500 whitespace-nowrap dark:text-slate-400">
          {item.category}
        </p>
      </div>
    </div>
  );
}

export function TechSlider() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <section
      aria-labelledby="tech-slider-heading"
      className="mx-auto w-full max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-20 dark:border-slate-800"
    >
      <FadeIn>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-medium tracking-widest text-blue-600 uppercase dark:text-blue-400">
              Stack tecnológico
            </p>
            <h2
              id="tech-slider-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
            >
              Herramientas y tecnologías que utilizo
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Desde prototipado visual hasta interfaces web multiplataforma, sitios estáticos y APIs backend.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.12}>
        {prefersReducedMotion ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {TECH_ITEMS.map((item) => (
              <li key={item.name}>
                <TechCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-tech-marquee flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
              <ul className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
                {TECH_ITEMS.map((item) => (
                  <li key={item.name} className="shrink-0">
                    <TechCard item={item} />
                  </li>
                ))}
              </ul>
              <ul
                aria-hidden="true"
                className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
              >
                {TECH_ITEMS.map((item) => (
                  <li key={`${item.name}-dup`} className="shrink-0">
                    <TechCard item={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </FadeIn>
    </section>
  );
}
