import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[20rem] grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 border border-gray-100 group/bento hover:shadow-2xl transition-all duration-500 p-8 md:p-12 justify-between flex flex-col space-y-6 bg-white hover:border-brand-gold/30 overflow-hidden relative",
        className
      )}
    >
      {/* Visual Header / Image Container */}
      <div className="relative z-0 h-full overflow-hidden grayscale group-hover/bento:grayscale-0 transition-all duration-700">
         {header}
      </div>

      <div className="transition duration-500 relative z-10 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
            {icon}
            <div className="font-bold text-[9px] tracking-[0.4em] uppercase text-brand-gold/60">
                Service · Pillar
            </div>
        </div>
        <div className="font-serif font-light text-[clamp(28px,3vw,36px)] text-brand-green-dark mb-4 leading-[1.1] group-hover/bento:text-brand-green transition-colors">
          {title}
        </div>
        <div className="font-sans font-light text-sm text-gray-500 leading-relaxed group-hover/bento:text-gray-700 transition-colors">
          {description}
        </div>
      </div>
      
      {/* High-fidelity architectural flourish */}
      <div className="absolute top-0 right-0 w-16 h-16 border-t-[0.5px] border-r-[0.5px] border-gray-100 pointer-events-none group-hover/bento:border-brand-gold group-hover/bento:w-20 group-hover/bento:h-20 transition-all duration-700" />
      <div className="absolute bottom-4 right-8 opacity-0 translate-x-4 group-hover/bento:opacity-100 group-hover/bento:translate-x-0 transition-all duration-500">
         <span className="text-brand-gold text-[10px] font-bold tracking-widest uppercase">Explore →</span>
      </div>
    </div>
  );
};
