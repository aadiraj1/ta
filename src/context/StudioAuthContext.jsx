import React, { createContext, useContext, useEffect, useState } from 'react';
import studiosData from '../data/studios.json';

const STORAGE_KEY = 'takamasu_studio_session';
const StudioAuthContext = createContext(null);

function toPublicStudioSession(studio) {
  return {
    studioCode: studio.studioCode,
    studioName: studio.studioName,
    username: studio.username,
    location: studio.location
  };
}

export function StudioAuthProvider({ children }) {
  const [studio, setStudio] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      const valid = studiosData.studios.find(
        (s) => s.username === parsed?.username && s.studioName === parsed?.studioName
      );
      return valid ? toPublicStudioSession(valid) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (studio) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(studio));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [studio]);

  const loginStudio = (identifier, password) => {
    const normalized = String(identifier || '').trim().toLowerCase();
    const rawPassword = String(password || '');

    if (!normalized || !rawPassword) {
      return { ok: false, error: 'Please enter both your studio name (or username) and password.' };
    }

    const matched = studiosData.studios.find(
      (s) =>
        (s.username.toLowerCase() === normalized ||
          s.studioName.toLowerCase() === normalized ||
          s.studioCode.toLowerCase() === normalized) &&
        s.password === rawPassword
    );

    if (!matched) {
      return {
        ok: false,
        error: 'Invalid studio name/username or password. Please check your authorized studio credentials.'
      };
    }

    const session = toPublicStudioSession(matched);
    setStudio(session);
    return { ok: true, studio: session };
  };

  const logoutStudio = () => {
    setStudio(null);
  };

  return (
    <StudioAuthContext.Provider value={{ studio, loginStudio, logoutStudio }}>
      {children}
    </StudioAuthContext.Provider>
  );
}

export function useStudioAuth() {
  return useContext(StudioAuthContext);
}
