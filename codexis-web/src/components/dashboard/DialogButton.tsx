import { ChevronDown } from 'lucide-react'
import React from 'react'

const DialogButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className = '', ...props }, ref) => {
    return (
      <button
        ref={ref}
        {...props}
        type="button"
        className={`relative inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#0e0e12] text-white font-medium overflow-hidden group cursor-pointer ${className}`}
      >
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-cyan-500 to-cyan-500 blur-md opacity-75"></span>
        <span className="absolute inset-[2px] rounded-lg bg-[#0e0e12]"></span>
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out"></span>

        <span className="relative z-10 whitespace-nowrap text-sm">Create new Project</span>
        <span className="relative z-10">
          <ChevronDown size={18} />
        </span>
      </button>
    )
  }
)

DialogButton.displayName = 'DialogButton'

export default DialogButton
