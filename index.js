console.log("1. App Started.");

// We simulate a delay, then load the Parent Chunk ONLY.
setTimeout(() => {
  console.log("2. Loading the Parent Chunk (SliceLoader) now...");
  import('./SliceLoader.js');
}, 3000);
