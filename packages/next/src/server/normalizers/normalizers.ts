import type { Normalizer } from './normalizer'


export class Normalizers implements Normalizer {
  constructor(private readonly normalizers: Array<Normalizer> = []) {}

  public push(normalizer: Normalizer) {
    this.normalizers.push(normalizer)
  }

  public normalize(pathname: string): string {
    return this.normalizers.reduce<string>(
      (normalized, normalizer) => normalizer.normalize(normalized),
      pathname
    )
  }
}
