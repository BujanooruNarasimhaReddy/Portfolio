import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

/**
 * Renders the user's dynamic profile photo from portfolioData.js,
 * falling back to initials if the image fails to load.
 */
export function BrandAvatar({ className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = personalInfo.name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={`brand-icon ${!imgFailed ? 'brand-icon--avatar' : ''} ${className}`.trim()}>
      {!imgFailed ? (
        <img
          src={personalInfo.avatarUrl}
          alt={personalInfo.fullName}
          className="brand-avatar-img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
