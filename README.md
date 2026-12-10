# Pixels

Pixels measures surface features on microscopic images: damage coverage, feature size and anisotropy.
All processing runs in the browser with [OpenCV.js](https://docs.opencv.org/4.x/d5/d10/tutorial_js_root.html).

## How it works

Each image goes through these steps:

1. **Crop and denoise.** The microscope info bar at the bottom can be cropped away, and a median blur removes speckle noise while keeping edges sharp.
2. **Binarize.** Adaptive thresholding separates dark features from the background, even when lighting varies across the image.
3. **Clean up.** Morphological opening removes leftover specks and splits features joined by thin bridges.
4. **Find contours.** Each feature becomes a contour; contours outside the chosen min/max area are ignored.
5. **Measure.** For each contour Pixels computes area, perimeter, orientation and aspect ratio (from a fitted rotated rectangle), then totals coverage and average alignment for the image.

## Requirements

To develop the application, you will need:

- [Node.js](https://nodejs.org/en)
- [NPM](https://www.npmjs.com/)

## Running the application locally

1. Install the dependencies using:

```shell
npm install
```

2. Start the application using:

```shell
npm run dev
```

3. Open the URL Vite prints (by default [http://localhost:5173/pixels/](http://localhost:5173/pixels/)).

## Copyright

Released under the MIT License.
See the [LICENSE](https://github.com/NTU-KhPI-CMPS/pixels/blob/main/LICENSE) file.
