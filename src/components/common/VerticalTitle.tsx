import React from 'react';

interface VerticalTitleProps {
  title: string;
  subTitle?: string;
  align?: 'left' | 'right';
  className?: string;
}

export const VerticalTitle: React.FC<VerticalTitleProps> = ({
  title,
  subTitle,
  align = 'left',
  className = '',
}) => {
  return (
    <div
      className={`hidden md:flex flex-col items-center justify-start absolute top-12 ${
        align === 'left' ? 'left-8 lg:left-12' : 'right-8 lg:right-12'
      } ${className}`}
    >
      {/* Small top horizontal dash */}
      <span className="w-1px h-6 bg-jp-gold mb-4" />
      
      {/* Main Japanese title - Vertical Text */}
      <span className="vertical-text font-serif text-sm tracking-widest text-jp-gold font-medium select-none">
        {title}
      </span>
      
      {/* En subtitle - Vertical Text */}
      {subTitle && (
        <span className="vertical-text text-[10px] tracking-widest text-jp-sand mt-6 uppercase font-light select-none">
          {subTitle}
        </span>
      )}
    </div>
  );
};
