import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
  reveal?: 'none' | 'curtain';
}

export default function AnimatedSection({ 
  children, 
  className = '', 
  delay = 0, 
  style,
  reveal = 'none' 
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  if (reveal === 'curtain') {
    return (
      <div ref={ref} className={`curtain-reveal-container ${className} ${inView ? 'in-view' : ''}`} style={style}>
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={inView ? { clipPath: 'inset(0 0 0% 0)' } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
          className="h-full w-full"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
