// usePersistedState.js
import { useState, useEffect } from "react";
import dayjs from "dayjs";

/**
 * Custom hook to manage persisted state in localStorage scoped by propertyId.
 *
 * @param {string} key - The base key for localStorage.
 * @param {string|number} propertyId - The unique identifier for the property/flat.
 * @param {any} defaultValue - The initial state value.
 * @param {function} transform - A function to deserialize stored data.
 * @returns {[any, function]} - The state and the setter function.
 */
const usePersistedState = (
  key,
  propertyId,
  defaultValue,
  transform = (val) => val
) => {
  if (!propertyId) {
    console.warn(
      `usePersistedState: propertyId is undefined for key "${key}". Using "default" as fallback.`
    );
  }

  // Construct a unique key by combining the base key with propertyId
  const effectivePropertyId = propertyId || "default";
  const storageKey = `${key}_${effectivePropertyId}`;

  const [state, setState] = useState(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        console.log(`Loaded from localStorage [${storageKey}]:`, parsed);
        // Apply transformation if provided (e.g., convert strings to dayjs objects)
        return transform(parsed);
      } catch (error) {
        console.error(`Error parsing localStorage key "${storageKey}":`, error);
        return defaultValue;
      }
    }
    return defaultValue;
  });

  useEffect(() => {
    try {
      const serialized = JSON.stringify(state, (key, value) => {
        if (dayjs.isDayjs(value)) {
          return value.toISOString(); // Serialize dayjs objects as ISO strings
        }
        return value;
      });
      localStorage.setItem(storageKey, serialized);
      console.log(`Saved to localStorage [${storageKey}]:`, serialized);
    } catch (error) {
      console.error(`Error saving localStorage key "${storageKey}":`, error);
    }
  }, [storageKey, state]);

  return [state, setState];
};

export default usePersistedState;
