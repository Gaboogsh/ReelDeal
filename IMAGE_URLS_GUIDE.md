# Adding Image URLs to Movies

## How to Add Images

You can paste image URLs directly into the movie data! The app supports both:
- **Remote URLs** (links from the web)
- **Local files** (if you download them later)

## Where to Add URLs

Open `src/data/moviesData.js` and find each movie's `images: []` array. Replace the empty array with image URLs.

### Example:

```javascript
{
  id: 1,
  name: 'Inception',
  images: [
    'https://example.com/inception-poster.jpg',
    'https://example.com/inception-scene1.jpg',
    'https://example.com/inception-scene2.jpg',
  ],
  // ... rest of movie data
}
```

## Image Requirements

- **Format**: JPG, PNG, or any web image format
- **Number**: 3 images per movie (or just 1-2 if you prefer)
- **Size**: Any size works, but larger is better (800x1200px or bigger)

## Good Sources for Movie Images

1. **The Movie Database (TMDB)**
   - Go to https://www.themoviedb.org/
   - Search for the movie
   - Right-click on images → "Copy image address"
   - Use those URLs

2. **IMDb**
   - Go to https://www.imdb.com/
   - Search for the movie
   - Images section → Right-click → "Copy image address"

3. **Any public image hosting**
   - Upload images to Imgur, Google Drive (make public), or similar
   - Copy the direct image URLs

## Quick Setup

Just paste your image URLs like this:

```javascript
images: [
  'https://image.tmdb.org/t/p/w500/path-to-poster.jpg',
  'https://image.tmdb.org/t/p/w1280/path-to-backdrop1.jpg',
  'https://image.tmdb.org/t/p/w1280/path-to-backdrop2.jpg',
]
```

## Note

- Make sure URLs are direct image links (ending in .jpg, .png, etc.)
- The app will show placeholders if images fail to load
- No need to download files - just paste the URLs!

