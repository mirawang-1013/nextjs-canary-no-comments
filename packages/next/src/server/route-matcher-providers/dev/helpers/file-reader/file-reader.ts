export interface FileReader {
  
  read(dir: string): Promise<ReadonlyArray<string>> | ReadonlyArray<string>
}
