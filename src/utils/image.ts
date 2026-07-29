export function useImageFallback(event: Event, fallback = '/logo.png') {
  const image = event.currentTarget as HTMLImageElement
  if (!image.src.endsWith(fallback)) image.src = fallback
}
