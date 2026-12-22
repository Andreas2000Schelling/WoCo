const kilometers = new Intl.NumberFormat('da-DK', { maximumFractionDigits: 1 })

/* 600 -> "600 m", 1500 -> "1,5 km" */
export function formatDistance(meters: number) {
  return meters < 1000 ? `${meters} m` : `${kilometers.format(meters / 1000)} km`
}
