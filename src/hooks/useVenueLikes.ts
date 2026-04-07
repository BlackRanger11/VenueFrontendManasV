import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const STORAGE_PREFIX = "venueLikes";

const getStorageKey = (userId?: string | null) =>
  `${STORAGE_PREFIX}:${userId || "guest"}`;

const readLikes = (key: string): string[] => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
};

const writeLikes = (key: string, values: string[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(values));
  } catch {
    // ignore storage write failures
  }
};

export function useVenueLikes() {
  const { user } = useAuth();
  const storageKey = useMemo(
    () => getStorageKey(user?.id || user?.email),
    [user?.id, user?.email],
  );

  const [likedIds, setLikedIds] = useState<string[]>(() => readLikes(storageKey));

  useEffect(() => {
    setLikedIds(readLikes(storageKey));
  }, [storageKey]);

  useEffect(() => {
    writeLikes(storageKey, likedIds);
  }, [storageKey, likedIds]);

  const isLiked = (id: string | number) => likedIds.includes(String(id));

  const toggleLike = (id: string | number) => {
    const key = String(id);
    setLikedIds((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  return { likedIds, isLiked, toggleLike, setLikedIds };
}
