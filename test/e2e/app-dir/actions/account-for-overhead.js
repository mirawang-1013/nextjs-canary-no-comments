
export function accountForOverhead(megaBytes) {
  
  return Math.floor(1024 * 1024 * megaBytes * 0.95)
}
