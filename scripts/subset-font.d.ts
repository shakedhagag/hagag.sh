declare module 'subset-font' {
  export default function subsetFont(
    font: Uint8Array,
    text: string,
    options?: {
      targetFormat?: 'sfnt' | 'woff' | 'woff2' | 'truetype';
      preserveNameIds?: Array<number>;
      variationAxes?: Record<
        string,
        number | { min: number; max: number; default?: number }
      >;
    }
  ): Promise<Uint8Array>;
}
