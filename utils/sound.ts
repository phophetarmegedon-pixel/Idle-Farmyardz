// A simple sound player utility.
// NOTE: This assumes audio files exist at the specified paths (e.g., /sounds/purchase.mp3).
// We cannot add asset files in this environment, but this code enables the functionality.

const audioCache: { [key: string]: HTMLAudioElement } = {};

const playSound = (soundFile: string, volume: number = 0.5) => {
  let audio = audioCache[soundFile];
  if (!audio) {
    try {
        audio = new Audio(soundFile);
        audioCache[soundFile] = audio;
    } catch (e) {
        console.error("Could not create audio", e);
        return;
    }
  }
  
  audio.currentTime = 0;
  audio.volume = volume;

  // Play can be interrupted by another play call, which is fine.
  // It can also fail if the user hasn't interacted with the page yet.
  // We'll catch the error to prevent crashes.
  audio.play().catch(error => {
    // This error is common on the first few ticks before a user interaction.
    // console.error(`Could not play sound ${soundFile}:`, error);
  });
};

export default playSound;
