// For public pages: returns null, and logs why, when content can't be loaded.
export async function tryRead<T>(read: () => Promise<T>): Promise<T | null> {
  try {
    return await read();
  } catch (err) {
    console.error("Failed to load content:", err);
    return null;
  }
}
