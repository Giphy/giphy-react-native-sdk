// Only track players created in this log window. A release for an older player
// must not hide a new player that starts after its view has been dropped.
export function unreleasedAndroidPlayers(log: string): string[] {
  const players = new Set<string>()
  for (const line of log.split('\n')) {
    const match = line.match(/ExoPlayerImpl: (Init|Release) ([0-9a-f]+) \[ExoPlayerLib\//)
    if (!match) {
      continue
    }
    const [, event, id] = match
    if (event === 'Init') {
      players.add(id)
    } else {
      players.delete(id)
    }
  }
  return [...players]
}
