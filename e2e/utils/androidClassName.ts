import fs from 'fs'
import path from 'path'

let classNames: Map<string, string> | undefined

// The Android Detox configuration runs the minified release APK. Resolve native
// selectors from that build's mapping instead of keeping SDK class names for tests.
export function androidClassName(name: string): string {
  if (!classNames) {
    const mappingPath = path.resolve(__dirname, '../../example/android/app/build/outputs/mapping/release/mapping.txt')
    const mapping = fs.readFileSync(mappingPath, 'utf8')
    classNames = new Map([...mapping.matchAll(/^(\S+) -> (\S+):$/gm)].map((match) => [match[1], match[2]]))
  }
  return classNames.get(name) ?? name
}
