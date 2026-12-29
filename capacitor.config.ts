import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'tj.chessworld.offline',
  appName: 'ChessWorld Offline',
  webDir: 'dist',
  backgroundColor: '#0b1118',
  android: {
    allowMixedContent: false
  }
}

export default config
