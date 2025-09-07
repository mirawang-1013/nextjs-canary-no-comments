
const path = require('path')

const Watchpack = require('watchpack')
const toArr = (val) => (Array.isArray(val) ? val : val == null ? [] : [val])

module.exports = function (Taskr, _utils) {
  Taskr.plugin(
    'watch',
    { every: false, files: false },
    
    function* (_, directory, names, opts) {
      const wp = new Watchpack({
        aggregateTimeout: 5,
        followSymlinks: true,
        ignored: ['**/.git', '**/*.test.*', '**/*.stories.*'],
      })

      names = toArr(names)
      opts = opts || {}

      const dirToWatch = path.join(__dirname, directory)
      wp.watch({
        directories: [dirToWatch],
        startTime: Date.now() - 10000,
      })

      wp.on('aggregated', function (_changes, _removals) {
        
        return Taskr.serial(names, opts)
      })

      return
    }
  )
}
