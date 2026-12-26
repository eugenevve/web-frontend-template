export default function iosPWASplash(iconURL: string, backgroundColor: string): void {
  // We verify that the icon URL has been passed correctly
  if (iconURL.length === 0) {
    throw new Error("Invalid icon URL provided");
  }

  // Get the screen size and pixel density
  const screenWidth = screen.width;
  const screenHeight = screen.height;
  const pixelRatio = window.devicePixelRatio || 1;

  // Create canvas for portrait and landscape orientation
  const portraitCanvas = document.createElement("canvas");
  const landscapeCanvas = document.createElement("canvas");

  const portraitContext = portraitCanvas.getContext("2d");
  const landscapeContext = landscapeCanvas.getContext("2d");

  // Check the drawing context
  if (!portraitContext || !landscapeContext) {
    throw new Error("Failed to get canvas context");
  }

  // Load the icon image
  const iconImage = new Image();

  iconImage.onerror = function () {
    throw new Error("Failed to load icon image");
  };

  iconImage.src = iconURL;

  // Handle the loaded icon
  iconImage.onload = function () {
    // Calculate icon size
    const iconSizeWidth = iconImage.width / (3 / pixelRatio);
    const iconSizeHeight = iconImage.height / (3 / pixelRatio);

    // Set canvas size
    portraitCanvas.width = screenWidth * pixelRatio;
    landscapeCanvas.height = portraitCanvas.width;
    portraitCanvas.height = screenHeight * pixelRatio;
    landscapeCanvas.width = portraitCanvas.height;

    // Set background color
    portraitContext.fillStyle = backgroundColor;
    landscapeContext.fillStyle = backgroundColor;
    portraitContext.fillRect(0, 0, portraitCanvas.width, portraitCanvas.height);
    landscapeContext.fillRect(0, 0, landscapeCanvas.width, landscapeCanvas.height);

    // Draw the icon on the canvas
    const portraitIconX = (portraitCanvas.width - iconSizeWidth) / 2;
    const portraitIconY = (portraitCanvas.height - iconSizeHeight) / 2;
    const landscapeIconX = (landscapeCanvas.width - iconSizeWidth) / 2;
    const landscapeIconY = (landscapeCanvas.height - iconSizeHeight) / 2;

    portraitContext.drawImage(iconImage, portraitIconX, portraitIconY, iconSizeWidth, iconSizeHeight);
    landscapeContext.drawImage(iconImage, landscapeIconX, landscapeIconY, iconSizeWidth, iconSizeHeight);

    // Create splash screen image links
    const portraitImageDataURL = portraitCanvas.toDataURL("image/png");
    const landscapeImageDataURL = landscapeCanvas.toDataURL("image/png");

    // Create link elements with attributes to add to the document head
    const portraitSplashLink = document.createElement("link");
    portraitSplashLink.setAttribute("rel", "apple-touch-startup-image");
    portraitSplashLink.setAttribute("media", "screen and (orientation: portrait)");
    portraitSplashLink.setAttribute("href", portraitImageDataURL);
    document.head.appendChild(portraitSplashLink);

    // Create and append the landscape splash screen link
    const landscapeSplashLink = document.createElement("link");
    landscapeSplashLink.setAttribute("rel", "apple-touch-startup-image");
    landscapeSplashLink.setAttribute("media", "screen and (orientation: landscape)");
    landscapeSplashLink.setAttribute("href", landscapeImageDataURL);
    document.head.appendChild(landscapeSplashLink);
  };
}
