
import Runner from 'jscodeshift/src/Runner'

export default function runJscodeshift(
  transformerPath: string,
  flags: { [key: string]: any },
  files: string[]
) {
  
  
  return Runner.run(transformerPath, files, {
    ignorePattern: [
      '**/node_modules/**',
      '**/.next/**',
      '**/build/**',
      
      '**/*.test.*',
      '**/*.spec.*',
      '**/__tests__/**',
      '**/__mocks__/**',
    ],
    extensions: 'tsx,ts,jsx,js',
    parser: 'tsx',
    verbose: 2,
    runInBand: true,
    ...flags,
  })
}
