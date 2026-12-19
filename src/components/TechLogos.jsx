import React from 'react';

// Official Colored Technology Logos & Clean Core Concept SVGs
// Consistent viewBox, crisp paths, official brand colors

export function PythonLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 256 255" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="py-blue" x1="12.96%" y1="12.04%" x2="79.64%" y2="78.01%">
          <stop offset="0%" stopColor="#387EB8" />
          <stop offset="100%" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="py-yellow" x1="19.13%" y1="20.58%" x2="90.8%" y2="84.28%">
          <stop offset="0%" stopColor="#FFE873" />
          <stop offset="100%" stopColor="#FFD43B" />
        </linearGradient>
      </defs>
      <path
        d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.577 34.475-33.319V28.187S194.274.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z"
        fill="url(#py-blue)"
      />
      <path
        d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.71c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.577-34.475 33.32v60.793s-4.84 28.115 62.518 28.115zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z"
        fill="url(#py-yellow)"
      />
    </svg>
  );
}

export function JavaScriptLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 630 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="630" height="630" rx="80" fill="#F7DF1E" />
      <path d="m423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-36.8 23.7c-9.73-17.34-22.42-24.96-47.4-24.96-22.42 0-35.95 13.96-35.95 28.34 0 19.89 14.8 26.65 39.77 37.22l14.8 6.35c49.9 21.15 76.1 43.56 76.1 91.8 0 52.4-41.5 82.5-95.2 82.5-54.6 0-89.2-28.76-104.9-63.45zm-177.1 5.92c-10.15 16.5-22.84 26.23-42.72 26.23-22.84 0-37.22-11.84-37.22-41.45V292.19h52.88v186.1c0 14.8 6.35 20.3 16.92 20.3 8.88 0 14.38-3.39 19.46-12.7z" fill="#000000" />
    </svg>
  );
}

export function SQLLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" fill="#00758F" fillOpacity="0.2" stroke="#00758F" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" stroke="#00758F" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" stroke="#00758F" />
      <path d="M12 12v5" stroke="#F29111" strokeWidth="2.5" />
      <path d="M9.5 14.5l2.5 2.5 4-4" stroke="#F29111" strokeWidth="2" />
    </svg>
  );
}

export function MySQLLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#00758F" fillOpacity="0.15" />
      <path d="M18.5 14.8c-.8.5-2.2.8-3.4.2-.6-.3-1.1-.8-1.5-1.4-.7-.9-1.1-2-1.2-3.1 0-.3.1-.6.3-.8.3-.3.8-.4 1.2-.3.7.1 1.3.5 1.7 1 .2.3.4.7.7.9.5.3 1.1.2 1.6 0 .4-.2.8-.5 1-.9-.1.8-.4 1.6-.9 2.2-.4.7-1 1.2-1.7 1.5l2.2.7z" fill="#00758F" />
      <path d="M7 16V9.5l3 4.5 3-4.5V16" stroke="#F29111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PostgreSQLLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#336791" fillOpacity="0.15" />
      <path d="M17.2 8.5c-.3-.8-1-1.6-1.8-2-.9-.4-2-.5-3-.3-1 .2-1.9.8-2.5 1.6-.7.9-1 2.1-.9 3.2.1 1.2.6 2.3 1.4 3.1.8.8 1.9 1.3 3 1.3.9 0 1.8-.3 2.5-.9l-1.3-1.6c-.4.4-.9.6-1.4.6-.7 0-1.4-.3-1.9-.8-.5-.5-.8-1.2-.8-2 .7.3 1.5.4 2.3.4 1 0 1.9-.3 2.7-.9.8-.6 1.3-1.6 1.2-2.7z" fill="#336791" />
      <circle cx="9.5" cy="10" r="1" fill="#336791" />
    </svg>
  );
}

export function SQLiteLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="3" width="20" height="18" rx="4" fill="#003B57" fillOpacity="0.12" stroke="#003B57" strokeWidth="1.5" />
      <path d="M7 8h10M7 12h7M7 16h4" stroke="#003B57" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 14l2 2-4 4" stroke="#00A98F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HTML5Logo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <path fill="#E34F26" d="M71 460L30 0h452l-41 460-185 52z" />
      <path fill="#EF652A" d="M256 472l149-41 35-394H256z" />
      <path fill="#EBEBEB" d="M256 208H181l-5-57h80V95H108l15 170h133zM256 356l-67-18-4-50h-57l8 97 120 33z" />
      <path fill="#FFF" d="M256 208h75l-7 78-68 18v57l120-33 16-177H256zM256 95v56h140l5-56z" />
    </svg>
  );
}

export function CSS3Logo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <path fill="#1572B6" d="M71 460L30 0h452l-41 460-185 52z" />
      <path fill="#33A9DC" d="M256 472l149-41 35-394H256z" />
      <path fill="#EBEBEB" d="M256 208H181l-5-57h80V95H108l15 170h133zM256 356l-67-18-4-50h-57l8 97 120 33z" />
      <path fill="#FFF" d="M256 208h75l-7 78-68 18v57l120-33 16-177H256zM256 95v56h140l5-56z" />
    </svg>
  );
}

export function ReactLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 115.3 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="57.65" cy="50" rx="16.7" ry="44.5" fill="none" stroke="#61DAFB" strokeWidth="7" transform="rotate(30 57.65 50)" />
      <ellipse cx="57.65" cy="50" rx="16.7" ry="44.5" fill="none" stroke="#61DAFB" strokeWidth="7" transform="rotate(90 57.65 50)" />
      <ellipse cx="57.65" cy="50" rx="16.7" ry="44.5" fill="none" stroke="#61DAFB" strokeWidth="7" transform="rotate(150 57.65 50)" />
      <circle cx="57.65" cy="50" r="9" fill="#61DAFB" />
    </svg>
  );
}

export function FlaskLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2v7.31L4.69 19.3A2 2 0 0 0 6.44 22h11.12a2 2 0 0 0 1.75-2.7L14 9.31V2" stroke="#000000" className="dark:stroke-[#F5EFEB]" />
      <path d="M8.5 2h7" stroke="#000000" className="dark:stroke-[#F5EFEB]" />
      <path d="M6.5 17h11" stroke="#A8875A" strokeWidth="2.5" />
    </svg>
  );
}

export function DjangoLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="3" width="20" height="18" rx="4" fill="#092E20" />
      <text x="6" y="16" fill="#44B78B" fontSize="11" fontWeight="bold" fontFamily="sans-serif">dj</text>
    </svg>
  );
}

export function FastAPILogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#059669" fillOpacity="0.2" stroke="#059669" strokeWidth="1.5" />
      <path d="M13 3L6 13h5l-1 8 8-11h-5l1-7z" fill="#059669" />
    </svg>
  );
}

export function GitLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.6 10.9L13.1 2.4a1.7 1.7 0 0 0-2.4 0L8.3 4.8l3 3c.4-.1.8 0 1.1.2.7.7.7 1.8 0 2.5a1.77 1.77 0 0 1-2.5 0 1.7 1.7 0 0 1-.3-1.1L6.7 6.5 2.4 10.8a1.7 1.7 0 0 0 0 2.4l8.5 8.5a1.7 1.7 0 0 0 2.4 0l8.3-8.3c.7-.7.7-1.8 0-2.5z" fill="#F05032" />
      <circle cx="11.5" cy="9.5" r="1.5" fill="#FFF" />
      <circle cx="11.5" cy="17.5" r="1.5" fill="#FFF" />
      <circle cx="15.5" cy="13.5" r="1.5" fill="#FFF" />
      <path d="M11.5 11v5M12.5 10.5l2 2" stroke="#FFF" strokeWidth="1.2" />
    </svg>
  );
}

export function GitHubLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function VSCodeLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.5 2.5l-9 8.2-4.5-3.5L2 8.4v7.2l2 1.2 4.5-3.5 9 8.2 4.5-2.2V4.7l-4.5-2.2z" fill="#007ACC" fillOpacity="0.2" />
      <path d="M17.5 2.5l-9 8.2 9 8.2 4.5-2.2V4.7l-4.5-2.2z" fill="#007ACC" />
      <path d="M4 8.4l4.5 3.3L4 15.6l-2-1V9.6l2-1.2z" fill="#1F9CF0" />
      <path d="M17.5 2.5L8.5 10.7l-4.5-3.5 13.5-4.7z" fill="#0065A9" />
    </svg>
  );
}

export function ExcelLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#107C41" />
      <path d="M7.5 7.5L12 12m0 0l4.5 4.5M12 12l4.5-4.5M12 12L7.5 16.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function PowerPointLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#D24726" />
      <path d="M8.5 7h4a3 3 0 0 1 0 6H8.5V7zm0 6v4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Clean Generic Icons for Core Concepts
export function DSALogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2.5" fill="#A8875A" fillOpacity="0.25" stroke="#A8875A" />
      <circle cx="6" cy="18" r="2.5" fill="#A8875A" fillOpacity="0.25" stroke="#A8875A" />
      <circle cx="18" cy="18" r="2.5" fill="#A8875A" fillOpacity="0.25" stroke="#A8875A" />
      <path d="M10.5 7.2L7.5 15.5M13.5 7.2l3 8.3" stroke="#A8875A" strokeWidth="1.75" />
    </svg>
  );
}

export function OOPLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="#C4A67B" fill="#C4A67B" fillOpacity="0.15" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" stroke="#C4A67B" />
      <line x1="12" y1="22.08" x2="12" y2="12" stroke="#C4A67B" />
    </svg>
  );
}

export function RestApiLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="12" r="3" fill="#A8875A" fillOpacity="0.2" stroke="#A8875A" />
      <circle cx="18" cy="6" r="3" fill="#A8875A" fillOpacity="0.2" stroke="#A8875A" />
      <circle cx="18" cy="18" r="3" fill="#A8875A" fillOpacity="0.2" stroke="#A8875A" />
      <path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4" stroke="#A8875A" strokeWidth="1.75" />
    </svg>
  );
}

export function NumPyLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2z" fill="#4DABCF" fillOpacity="0.22" stroke="#4D77CF" strokeWidth="1.6" />
      <path d="M8 16V8l8 8V8" stroke="#4D77CF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PandasLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="6" y="4" width="2.8" height="7" rx="1" fill="#150458" className="dark:fill-[#A89AF8]" />
      <rect x="6" y="13" width="2.8" height="2.8" rx="1" fill="#FFCA00" />
      <rect x="6" y="17.5" width="2.8" height="2.5" rx="1" fill="#150458" className="dark:fill-[#A89AF8]" />
      <rect x="11" y="7" width="2.8" height="10" rx="1" fill="#150458" className="dark:fill-[#A89AF8]" />
      <rect x="16" y="4" width="2.8" height="2.8" rx="1" fill="#E70488" />
      <rect x="16" y="8.5" width="2.8" height="11.5" rx="1" fill="#150458" className="dark:fill-[#A89AF8]" />
    </svg>
  );
}

export function MatplotlibLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#11557C" fillOpacity="0.18" stroke="#11557C" strokeWidth="1.6" />
      <path d="M12 12L17.5 6.5A8 8 0 0 1 20 12h-8z" fill="#E66C37" />
      <path d="M12 12l-6-4.5A7.5 7.5 0 0 0 4.5 13L12 12z" fill="#46A094" />
      <path d="M12 12v8a8 8 0 0 1-7-4l7-4z" fill="#3B7EA1" />
    </svg>
  );
}

export function ScikitLearnLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <ellipse cx="10" cy="13" rx="6.5" ry="5" fill="#F89939" fillOpacity="0.28" stroke="#F89939" strokeWidth="1.6" />
      <circle cx="16.5" cy="9.5" r="4" fill="#3499CD" fillOpacity="0.32" stroke="#3499CD" strokeWidth="1.6" />
    </svg>
  );
}

export function OpenCVLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 3a4.5 4.5 0 1 0 3.9 6.75L12 7.5V3z" fill="#FF2A2A" fillOpacity="0.85" />
      <path d="M6.5 13a4.5 4.5 0 1 0 3.9 6.75L6.5 17.5V13z" fill="#2AD44D" fillOpacity="0.85" />
      <path d="M17.5 13a4.5 4.5 0 1 0 3.9 6.75L17.5 17.5V13z" fill="#2A7FFF" fillOpacity="0.85" />
    </svg>
  );
}

export function AWSLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M6.5 15.5c3.5 2.4 7.8 2.4 11.2 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
      <path d="M16.2 14.5l2 0.7-.6 2" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 12.2l1.6-4.4 1.6 4.4M6.5 10.9h2.2M10.7 7.8l1 4.4 1.1-3.4 1.1 3.4 1-4.4M16.4 11.8c.4.3.9.4 1.4.4.7 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.1-.9-.8-.2-1.3-.5-1.3-1.2 0-.7.6-1.2 1.4-1.2.5 0 .9.1 1.2.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LangChainLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M8.5 14.5L6 17a3 3 0 0 0 4.2 4.2l2.5-2.5" stroke="#1C3C3C" className="dark:stroke-[#5EEAD4]" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M15.5 9.5L18 7a3 3 0 0 0-4.2-4.2l-2.5 2.5" stroke="#1C3C3C" className="dark:stroke-[#5EEAD4]" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M9 15l6-6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AILogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" fill="#A8875A" fillOpacity="0.25" stroke="#A8875A" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="18.5" cy="17.5" r="2" fill="#C4A67B" />
    </svg>
  );
}

export function VectorSearchLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="10.5" cy="10.5" r="6" fill="#00ADD8" fillOpacity="0.18" stroke="#00ADD8" strokeWidth="1.8" />
      <path d="M15 15l5 5" stroke="#00ADD8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10.5" cy="10.5" r="1.6" fill="#00ADD8" />
    </svg>
  );
}

// Master resolver function returning corresponding colored icon
export function getSkillLogo(skillName, className = "w-5 h-5 flex-shrink-0") {
  const normalized = (skillName || "").trim().toLowerCase();

  switch (normalized) {
    case 'python':
      return <PythonLogo className={className} />;
    case 'sql':
      return <SQLLogo className={className} />;
    case 'javascript':
      return <JavaScriptLogo className={className} />;
    case 'mysql':
      return <MySQLLogo className={className} />;
    case 'postgresql':
      return <PostgreSQLLogo className={className} />;
    case 'sqlite':
      return <SQLiteLogo className={className} />;
    case 'html5':
    case 'html':
      return <HTML5Logo className={className} />;
    case 'css3':
    case 'css':
      return <CSS3Logo className={className} />;
    case 'react.js':
    case 'react':
      return <ReactLogo className={className} />;
    case 'flask':
      return <FlaskLogo className={className} />;
    case 'django':
      return <DjangoLogo className={className} />;
    case 'fastapi':
      return <FastAPILogo className={className} />;
    case 'data structures and algorithms':
    case 'data structures & algorithms':
    case 'dsa':
      return <DSALogo className={className} />;
    case 'object-oriented programming (oop)':
    case 'object-oriented programming':
    case 'oop':
      return <OOPLogo className={className} />;
    case 'rest apis':
    case 'rest api':
      return <RestApiLogo className={className} />;
    case 'git':
      return <GitLogo className={className} />;
    case 'github':
      return <GitHubLogo className={className} />;
    case 'vs code':
    case 'visual studio code':
      return <VSCodeLogo className={className} />;
    case 'microsoft excel':
    case 'excel':
      return <ExcelLogo className={className} />;
    case 'microsoft powerpoint':
    case 'powerpoint':
      return <PowerPointLogo className={className} />;
    case 'numpy':
      return <NumPyLogo className={className} />;
    case 'pandas':
      return <PandasLogo className={className} />;
    case 'matplotlib':
      return <MatplotlibLogo className={className} />;
    case 'scikit-learn':
    case 'sklearn':
      return <ScikitLearnLogo className={className} />;
    case 'opencv':
      return <OpenCVLogo className={className} />;
    case 'aws (basic)':
    case 'aws':
      return <AWSLogo className={className} />;
    case 'langchain':
      return <LangChainLogo className={className} />;
    case 'llm apis':
    case 'rag':
      return <AILogo className={className} />;
    case 'faiss':
      return <VectorSearchLogo className={className} />;
    default:
      return null;
  }
}
