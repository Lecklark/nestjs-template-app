Bun.build({
  entrypoints: ['./src/main.ts'],
  format: 'esm',
  outdir: './dist',
  sourcemap: 'linked',
  target: 'bun',
  env: 'disable',
  external: [
    '@nestjs/microservices',
    '@nestjs/websockets/socket-module',
    'async_hooks',
    'class-transformer',
    'class-validator',
    'ClassSerializerInterceptor',
    'perf_hooks',
    'repl',
    'ValidationPipe',
  ],
})
  .then((result) => {
    if (result.success) {
      console.log(`Build success`)
      return
    }

    console.log(`Build fail`)
    result.logs.forEach((log) => console.log(log))
  })
  .catch((err) => console.error(err))
