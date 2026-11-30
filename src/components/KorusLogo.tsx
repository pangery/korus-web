import React from 'react';

interface KorusLogoProps {
  theme?: 'dark' | 'light';
  className?: string;
}

export const KorusLogo: React.FC<KorusLogoProps> = ({
  theme,
  className = 'h-8 sm:h-9 w-auto',
}) => {
  const base = import.meta.env.BASE_URL || '/';
  const lightSrc = `${base}assets/korus-logo-light.png`;
  const darkSrc = `${base}assets/korus-logo-dark.png`;

  if (theme) {
    return (
      <div className="inline-flex items-center select-none">
        <img
          src={theme === 'dark' ? darkSrc : lightSrc}
          alt="KORUS Safety & Industry"
          className={`${className} object-contain transition-opacity duration-200`}
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center select-none">
      <img
        src={lightSrc}
        alt="KORUS Safety & Industry"
        className={`${className} object-contain dark:hidden`}
      />
      <img
        src={darkSrc}
        alt="KORUS Safety & Industry"
        className={`${className} object-contain hidden dark:block`}
      />
    </div>
  );
};
