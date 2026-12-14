import React from 'react';

const SIZE_CLASSES = {
  xs: 'w-7 h-7 text-xs',
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-2xl',
};

export function Avatar({ member, size = 'md', className = '' }) {
  const sizeCls = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const gradient = member?.avatarGradient || 'from-[#7C5CFC] to-[#58B8F5]';
  const initials = member?.initials || 'SS';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} font-display font-bold text-white shadow-sm ring-2 ring-white ${sizeCls} ${className}`}
      aria-label={member?.name || 'Member avatar'}
    >
      {initials}
    </div>
  );
}
