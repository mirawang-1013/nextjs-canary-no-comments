

type UpdateCallback = (update: ServerMessage) => void

type ChunkUpdateProvider = {
  push: (registration: [ChunkListPath, UpdateCallback]) => void
}

declare var TURBOPACK_CHUNK_UPDATE_LISTENERS:
  | ChunkUpdateProvider
  | [ChunkListPath, UpdateCallback][]
  | undefined


declare var __NEXT_HMR_CB: undefined | null | (() => void)
