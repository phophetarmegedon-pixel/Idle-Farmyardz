
import { Animal, AnimalType } from './types';

/**
 * Finds all animals of a specific type from a list of animals.
 * @param animals The array of all animals in the game state.
 * @param type The AnimalType to filter by.
 * @returns An array of animals of the specified type.
 */
export const findAnimals = (animals: Animal[], type: AnimalType): Animal[] => {
  return animals.filter(animal => animal.type === type);
};

/**
 * Removes a given list of animals from the main animal array.
 * @param allAnimals The array of all animals in the game state.
 * @param animalsToRemove An array of animal objects to be removed.
 * @returns A new array with the specified animals removed.
 */
export const removeAnimals = (allAnimals: Animal[], animalsToRemove: Animal[]): Animal[] => {
  const idsToRemove = new Set(animalsToRemove.map(a => a.id));
  return allAnimals.filter(animal => !idsToRemove.has(animal.id));
};

/**
 * Formats a number into a compact, readable string (e.g., 1234 -> 1.23k).
 * @param num The number to format.
 * @returns A formatted string.
 */
export const formatNumber = (num: number): string => {
  if (num < 1e3) return num.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  if (num < 1e6) return `${(num / 1e3).toFixed(2)}k`;
  if (num < 1e9) return `${(num / 1e6).toFixed(2)}M`;
  if (num < 1e12) return `${(num / 1e9).toFixed(2)}B`;
  return `${(num / 1e12).toFixed(2)}T`;
};

/**
 * Formats milliseconds into a human-readable time string (e.g., 90000 -> 01:30 or 1d 2h 3m 4s).
 * @param ms The number of milliseconds.
 * @returns A formatted time string.
 */
export const formatTime = (ms: number): string => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  
  if (totalSeconds > 86400) { // More than a day
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    let str = '';
    if (days > 0) str += `${days}d `;
    if (hours > 0) str += `${hours}h `;
    if (minutes > 0) str += `${minutes}m `;
    str += `${seconds}s`;
    
    return str.trim();
  } else { // Less than a day, use MM:SS
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
};

/**
 * Formats a timestamp into a relative "time ago" string.
 * @param timestamp The timestamp to format.
 * @returns A relative time string (e.g., "5m ago", "just now").
 */
export const formatTimeAgo = (timestamp: number): string => {
    const now = Date.now();
    const seconds = Math.floor((now - timestamp) / 1000);

    if (seconds < 10) return "just now";
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "mo ago";
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m ago";

    return Math.floor(seconds) + "s ago";
};