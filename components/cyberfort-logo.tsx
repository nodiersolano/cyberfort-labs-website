interface LogoProps {
  className?: string
  size?: number
}

export function CyberfortLogo({ className = "", size = 40 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer shield shape */}
      <path
        d="M50 5L10 25V55C10 75 25 90 50 95C75 90 90 75 90 55V25L50 5Z"
        fill="url(#shieldGradient)"
        stroke="url(#strokeGradient)"
        strokeWidth="2"
      />
      
      {/* Inner shield layer */}
      <path
        d="M50 12L18 29V54C18 70 30 83 50 87C70 83 82 70 82 54V29L50 12Z"
        fill="url(#innerGradient)"
        opacity="0.6"
      />
      
      {/* Circuit lines - horizontal */}
      <path
        d="M30 45H42M58 45H70"
        stroke="url(#circuitGradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M30 55H38M62 55H70"
        stroke="url(#circuitGradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Circuit lines - vertical */}
      <path
        d="M50 30V38M50 62V72"
        stroke="url(#circuitGradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Central hexagon/core */}
      <path
        d="M50 38L60 44V56L50 62L40 56V44L50 38Z"
        fill="url(#coreGradient)"
        stroke="url(#circuitGradient)"
        strokeWidth="1.5"
      />
      
      {/* Inner core dot */}
      <circle
        cx="50"
        cy="50"
        r="6"
        fill="url(#dotGradient)"
      />
      
      {/* Circuit nodes */}
      <circle cx="30" cy="45" r="3" fill="url(#nodeGradient)" />
      <circle cx="70" cy="45" r="3" fill="url(#nodeGradient)" />
      <circle cx="30" cy="55" r="3" fill="url(#nodeGradient)" />
      <circle cx="70" cy="55" r="3" fill="url(#nodeGradient)" />
      <circle cx="50" cy="30" r="3" fill="url(#nodeGradient)" />
      <circle cx="50" cy="72" r="3" fill="url(#nodeGradient)" />
      
      {/* Gradients */}
      <defs>
        <linearGradient id="shieldGradient" x1="10" y1="5" x2="90" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0a1628" />
          <stop offset="100%" stopColor="#0f2847" />
        </linearGradient>
        
        <linearGradient id="strokeGradient" x1="10" y1="5" x2="90" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        
        <linearGradient id="innerGradient" x1="18" y1="12" x2="82" y2="87" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f2847" />
        </linearGradient>
        
        <linearGradient id="circuitGradient" x1="30" y1="30" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        
        <linearGradient id="coreGradient" x1="40" y1="38" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
        
        <radialGradient id="dotGradient" cx="50" cy="50" r="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </radialGradient>
        
        <radialGradient id="nodeGradient" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#06b6d4" />
        </radialGradient>
      </defs>
    </svg>
  )
}
