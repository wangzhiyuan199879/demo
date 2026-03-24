import { Asset } from "cc";
export function filterAssetsByType<T extends Asset>(assets: Asset[], assetType: new (...args: any[]) => T): T[] {
  return assets.filter(asset => asset instanceof assetType) as T[];
}
export const toFixed = (num: number, digit: number = 4): number => Math.floor(num * 10 ** digit) / 10 ** digit;