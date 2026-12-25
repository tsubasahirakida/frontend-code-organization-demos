module.exports = {
  forbidden: [
    {
      name: 'no-unreachable',
      severity: 'error',
      from: { path: '^src/app/.*(page|layout)\\.tsx$' },
      to: { path: '^src/', pathNot: ['\\.d\\.ts$', '^src/app/'], reachable: false },
    },
  ],
  options: { doNotFollow: { path: 'node_modules' }, tsConfig: { fileName: 'tsconfig.json' }, tsPreCompilationDeps: true },
}
