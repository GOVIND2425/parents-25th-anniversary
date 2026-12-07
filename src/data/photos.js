const photoModules = import.meta.glob(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
);

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

export const bundledPhotos = Object.entries(photoModules)
  .sort(([pathA], [pathB]) => collator.compare(pathA, pathB))
  .slice(0, 5)
  .map(([path, src], index) => ({
    id: `bundled-${index + 1}`,
    src,
    name: path.split('/').pop() || `Memory ${index + 1}`,
  }));

export const hasBundledPhotos = bundledPhotos.length > 0;

