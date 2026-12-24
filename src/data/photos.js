const photoModules = import.meta.glob(
  '../assets/fotos/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP,GIF}',
  {
    eager: true,
    import: 'default',
  }
);

const naturalCollator = new Intl.Collator('es', {
  numeric: true,
  sensitivity: 'base',
});

export const photos = Object.entries(photoModules)
  .map(([path, src]) => {
    const filename = path.split('/').pop() || path;
    return {
      id: filename,
      filename,
      src,
    };
  })
  .sort((a, b) => naturalCollator.compare(a.filename, b.filename))
  .map((photo, index) => ({
    ...photo,
    number: index + 1,
  }));
