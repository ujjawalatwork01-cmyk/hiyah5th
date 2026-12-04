import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { MEDIA_ASSETS, MediaAssetKey } from '../config/mediaAssets';

interface StoredAssetRecord {
  key: MediaAssetKey;
  blob: Blob;
  fileName: string;
  updatedAt: number;
}

interface MediaContextValue {
  getAssetUrl: (key: MediaAssetKey) => string;
  isCustomUploaded: (key: MediaAssetKey) => boolean;
  getFileName: (key: MediaAssetKey) => string | null;
  uploadAsset: (key: MediaAssetKey, file: File) => Promise<void>;
  resetAsset: (key: MediaAssetKey) => Promise<void>;
  resetAllAssets: () => Promise<void>;
  isHydrated: boolean;
  isStudioOpen: boolean;
  openStudio: () => void;
  closeStudio: () => void;
}

const DB_NAME = 'heithvi_5th_birthday_media';
const STORE_NAME = 'assets';
const DB_VERSION = 1;

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

async function readAllRecords(): Promise<StoredAssetRecord[]> {
  try {
    const db = await openMediaDB();
    return await new Promise<StoredAssetRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as StoredAssetRecord[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function writeRecord(record: StoredAssetRecord): Promise<void> {
  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Still works in-memory via ObjectURL even if storage is restricted
  }
}

async function deleteRecord(key: MediaAssetKey): Promise<void> {
  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage errors
  }
}

async function clearAllRecords(): Promise<void> {
  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage errors
  }
}

const MediaContext = createContext<MediaContextValue | null>(null);

export const MediaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customUrls, setCustomUrls] = useState<Partial<Record<MediaAssetKey, string>>>({});
  const [fileNames, setFileNames] = useState<Partial<Record<MediaAssetKey, string>>>({});
  const [isHydrated, setIsHydrated] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const urlsRef = useRef<Partial<Record<MediaAssetKey, string>>>({});

  useEffect(() => {
    let active = true;
    readAllRecords().then((records) => {
      if (!active) return;
      const nextUrls: Partial<Record<MediaAssetKey, string>> = {};
      const nextNames: Partial<Record<MediaAssetKey, string>> = {};
      for (const rec of records) {
        if (rec.blob) {
          nextUrls[rec.key] = URL.createObjectURL(rec.blob);
          nextNames[rec.key] = rec.fileName;
        }
      }
      urlsRef.current = nextUrls;
      setCustomUrls(nextUrls);
      setFileNames(nextNames);
      setIsHydrated(true);
    });

    return () => {
      active = false;
      Object.values(urlsRef.current).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, []);

  const uploadAsset = useCallback(async (key: MediaAssetKey, file: File) => {
    const nextUrl = URL.createObjectURL(file);
    const prevUrl = urlsRef.current[key];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
    }
    urlsRef.current = { ...urlsRef.current, [key]: nextUrl };
    setCustomUrls((prev) => ({ ...prev, [key]: nextUrl }));
    setFileNames((prev) => ({ ...prev, [key]: file.name }));

    await writeRecord({
      key,
      blob: file,
      fileName: file.name,
      updatedAt: Date.now(),
    });
  }, []);

  const resetAsset = useCallback(async (key: MediaAssetKey) => {
    const prevUrl = urlsRef.current[key];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
    }
    const nextUrls = { ...urlsRef.current };
    delete nextUrls[key];
    urlsRef.current = nextUrls;

    setCustomUrls((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
    setFileNames((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });

    await deleteRecord(key);
  }, []);

  const resetAllAssets = useCallback(async () => {
    Object.values(urlsRef.current).forEach((url) => {
      if (url) URL.revokeObjectURL(url);
    });
    urlsRef.current = {};
    setCustomUrls({});
    setFileNames({});
    await clearAllRecords();
  }, []);

  const getAssetUrl = useCallback(
    (key: MediaAssetKey) => customUrls[key] || MEDIA_ASSETS[key].defaultPath,
    [customUrls]
  );

  const isCustomUploaded = useCallback((key: MediaAssetKey) => Boolean(customUrls[key]), [customUrls]);

  const getFileName = useCallback((key: MediaAssetKey) => fileNames[key] || null, [fileNames]);

  const openStudio = useCallback(() => setIsStudioOpen(true), []);
  const closeStudio = useCallback(() => setIsStudioOpen(false), []);

  return (
    <MediaContext.Provider
      value={{
        getAssetUrl,
        isCustomUploaded,
        getFileName,
        uploadAsset,
        resetAsset,
        resetAllAssets,
        isHydrated,
        isStudioOpen,
        openStudio,
        closeStudio,
      }}
    >
      {children}
    </MediaContext.Provider>
  );
};

export function useMedia(): MediaContextValue {
  const ctx = useContext(MediaContext);
  if (!ctx) {
    throw new Error('useMedia must be used within MediaProvider');
  }
  return ctx;
}
