// components/Sidebar.jsx (or Sidebar.tsx)

'use client'; // Needed if you are using Next.js App Router hooks

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Hook for App Router
import {
  FiHome,
  FiVideo,
  FiGlobe,
  FiImage,
  FiBookOpen,
  FiCheckSquare,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'; // Importing modern icons
import { MenuIcon, ToggleLeftIcon } from 'lucide-react';

// 1. Define Navigation Items with Icons
const navItems = [
  { name: 'Home', href: '/', Icon: FiHome },
  { name: 'YouTube Channel', href: '/youtube-channel', Icon: FiVideo },
  { name: 'Website', href: '/website', Icon: FiGlobe },
  { name: 'Media', href: '/media', Icon: FiImage },
  { name: 'Notes', href: '/notes', Icon: FiBookOpen },
  { name: 'Todos', href: '/todos', Icon: FiCheckSquare },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(true);

  // Define dynamic widths
  const sidebarWidth = isExpanded ? 'w-64' : 'w-20';
  const ToggleIcon = isExpanded ? FiChevronLeft : FiChevronRight;

  // Base styling for nav links
  const linkBaseClasses = 'flex items-center p-3 text-sm font-medium rounded-lg transition-all duration-300 ease-in-out group relative';
  const linkHoverClasses = 'hover:bg-zinc-600';
  
  // Zinc dark colors
  const bgColor = 'bg-zinc-800'; // Dark background
  const textColor = 'text-zinc-50'; // Light text

  return (
    <aside
      className={`${sidebarWidth} ${bgColor} ${textColor} min-h-screen flex flex-col shadow-2xl transition-all duration-300 ease-in-out`}
    >
      {/* Header and Collapse Button */}
      <div className="p-4 flex items-center justify-between border-b border-zinc-700">
        {isExpanded && (
          <div className="text-xl font-semibold tracking-wider">
            DASHBOARD
          </div>
        )}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`p-2 rounded-full ${isExpanded ? 'bg-zinc-700 hover:bg-zinc-600' : 'hover:bg-zinc-700'}`}
          aria-label={isExpanded ? 'Collapse Sidebar' : 'Expand Sidebar'}
        >
          {/* Render the appropriate toggle icon */}
           {ToggleIcon && <ToggleIcon size={20} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="grow p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            
            // Determine active/inactive classes
            const activeClasses = isActive ? 'bg-zinc-700 text-teal-400' : 'text-zinc-200';
            const LinkIcon = item.Icon;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`${linkBaseClasses} ${linkHoverClasses} ${activeClasses}`}
                >
                  <LinkIcon size={20} className="shrink-0" />
                  
                  {/* Link Text (only visible when expanded) */}
                  {isExpanded && (
                    <span className="ml-4 whitespace-nowrap overflow-hidden">
                      {item.name}
                    </span>
                  )}
                  
                  {/* Tooltip (only visible when collapsed) */}
                  {!isExpanded && (
                    <span className="absolute left-full ml-4 p-2 bg-zinc-700 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                      {item.name}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer/Settings Section */}
      <div className="mt-auto p-4 border-t border-zinc-700">
        <div className="flex items-center space-x-2">
          {isExpanded ? (
            <p className="text-xs text-zinc-400">Next.js Project v1.0</p>
          ) : (
            // Icon placeholder for a collapsed state footer item (e.g., Settings)
            <FiGlobe size={20} className="text-zinc-400" />
          )}
        </div>
      </div>
    </aside>
  );
}