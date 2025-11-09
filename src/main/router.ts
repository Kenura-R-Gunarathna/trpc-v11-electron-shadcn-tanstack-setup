// src\main\router.ts

import { initTRPC } from '@trpc/server'

const t = initTRPC.create({ isServer: true })

export const appRouter = t.router({
  ping: t.procedure.query(() => 'pong'),
  getUser: t.procedure
    .input((val: unknown) => val as number)
    .query(({ input }) => ({ id: input, name: 'John' }))
})

export type AppRouter = typeof appRouter
