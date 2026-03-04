export const MySlices = {
  fooBar: {
    // NOTE: We define this, but we will NEVER call it in this demo.
    preloadImport: () => import(/* webpackPreload: true */ './BigSlice.js'),
  }
};
console.log("✅ Parent Chunk (SliceLoader) loaded.");
