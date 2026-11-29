import { useCallback, useEffect, useState } from 'react';
import { loadSavedIds, storeSavedIds } from '../lib/savedStorage';

export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    loadSavedIds().then(setSavedIds);
  }, []);

  // The same function until savedIds changes, so a memo'd row can skip a render.
  const toggleSaved = useCallback(
    (id: number) => {
      const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
      setSavedIds(next);
      storeSavedIds(next);
    },
    [savedIds],
  );

  return { savedIds, toggleSaved };
}
