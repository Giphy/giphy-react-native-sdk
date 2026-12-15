import { unreleasedAndroidPlayers } from './androidPlayers'

describe('unreleasedAndroidPlayers', () => {
  it('accepts a view dropped before any player is created', () => {
    expect(unreleasedAndroidPlayers('--------- beginning of main')).toEqual([])
  })

  it('accepts a fast response whose player is released on unmount', () => {
    // Recorded from the optimized 2.5.4 APK: the response arrived before unmount.
    const log = `
12-11 21:01:16.335 4612 4612 I ExoPlayerImpl: Release 33b5bf2 [ExoPlayerLib/2.18.1]
12-11 21:01:16.372 4612 4612 I ExoPlayerImpl: Init 9717adb [ExoPlayerLib/2.18.1]
12-11 21:01:16.383 4612 4612 I ExoPlayerImpl: Release 9717adb [ExoPlayerLib/2.18.1]
`
    expect(unreleasedAndroidPlayers(log)).toEqual([])
  })

  it('detects a late player even if an older player was released', () => {
    const log = `
I ExoPlayerImpl: Release 33b5bf2 [ExoPlayerLib/2.18.1]
I ExoPlayerImpl: Init 9717adb [ExoPlayerLib/2.18.1]
`
    expect(unreleasedAndroidPlayers(log)).toEqual(['9717adb'])
  })

  it('requires a release for each newly created player', () => {
    const log = `
I ExoPlayerImpl: Init a1 [ExoPlayerLib/2.18.1]
I ExoPlayerImpl: Init b2 [ExoPlayerLib/2.18.1]
I ExoPlayerImpl: Release b2 [ExoPlayerLib/2.18.1]
`
    expect(unreleasedAndroidPlayers(log)).toEqual(['a1'])
  })

  it('detects a new lifetime when an identity is reused', () => {
    const log = `
I ExoPlayerImpl: Init a1 [ExoPlayerLib/2.18.1]
I ExoPlayerImpl: Release a1 [ExoPlayerLib/2.18.1]
I ExoPlayerImpl: Init a1 [ExoPlayerLib/2.18.1]
`
    expect(unreleasedAndroidPlayers(log)).toEqual(['a1'])
  })
})
