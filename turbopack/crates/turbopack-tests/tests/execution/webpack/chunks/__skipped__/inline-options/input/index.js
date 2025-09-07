it('should be able to use eager mode', function () {
  function load(name) {
    return import( './dir1/' + name)
  }
  return testChunkLoading(load, true, true)
})

it('should be able to use lazy-once mode', function () {
  function load(name) {
    return import( './dir2/' + name)
  }
  return testChunkLoading(load, false, true)
})

it('should be able to use lazy-once mode with name', function () {
  function load(name) {
    return import(
       './dir3/' +
        name
    )
  }
  return testChunkLoading(load, false, true)
})

it('should be able to use lazy mode', function () {
  function load(name) {
    return import( './dir4/' + name)
  }
  return testChunkLoading(load, false, false)
})

it('should be able to use lazy mode with name', function () {
  function load(name) {
    return import(
       './dir5/' + name
    )
  }
  return testChunkLoading(load, false, false)
})

it('should be able to use lazy mode with name and placeholder', function () {
  function load(name) {
    return import(
       './dir6/' +
        name
    )
  }
  return testChunkLoading(load, false, false)
})

it('should be able to combine chunks by name', function () {
  function load(name) {
    switch (name) {
      case 'a':
        return import( './dir7/a')
      case 'b':
        return import( './dir7/b')
      case 'c':
        return import( './dir7/c')
      case 'd':
        return import( './dir7/d')
      default:
        throw new Error('Unexpected test data')
    }
  }
  return testChunkLoading(load, false, true)
})

it('should be able to use weak mode', function () {
  function load(name) {
    return import( './dir8/' + name)
  }
  require('./dir8/a') 
  require('./dir8/b')
  require('./dir8/c')
  return testChunkLoading(load, true, true)
})

it('should be able to use weak mode (without context)', function () {
  function load(name) {
    switch (name) {
      case 'a':
        return import( './dir9/a')
      case 'b':
        return import( './dir9/b')
      case 'c':
        return import( './dir9/c')
      default:
        throw new Error('Unexpected test data')
    }
  }
  require('./dir9/a') 
  require('./dir9/b')
  require('./dir9/c')
  return testChunkLoading(load, true, true)
})

it('should not find module when mode is weak and chunk not served elsewhere', function () {
  var name = 'a'
  return import( './dir10/' + name).catch(
    function (e) {
      expect(e).toMatchObject({
        message: /not available/,
        code: /MODULE_NOT_FOUND/,
      })
    }
  )
})

it('should not find module when mode is weak and chunk not served elsewhere (without context)', function () {
  return import( './dir11/a').catch(function (e) {
    expect(e).toMatchObject({
      message: /not available/,
      code: /MODULE_NOT_FOUND/,
    })
  })
})

if (process.env.NODE_ENV === 'production') {
  it('should contain only one export from webpackExports from module', function () {
    return import( './dir12/a?1').then(
      (module) => {
        expect(module.usedExports).toEqual(['usedExports'])
      }
    )
  })

  it('should contain only webpackExports from module', function () {
    return import(
       './dir12/a?2'
    ).then((module) => {
      expect(module.usedExports).toEqual(['a', 'b', 'usedExports'])
    })
  })

  it('should contain only webpackExports from module in eager mode', function () {
    return import(
       './dir12/a?3'
    ).then((module) => {
      expect(module.usedExports).toEqual(['a', 'b', 'usedExports'])
    })
  })

  it('should contain webpackExports from module in weak mode', function () {
    require.resolve('./dir12/a?4')
    return import(
       './dir12/a?4'
    ).then((module) => {
      expect(module.usedExports).toEqual(['a', 'b', 'usedExports'])
    })
  })

  it('should not mangle webpackExports from module', function () {
    return import( './dir12/a?5').then(
      (module) => {
        expect(module).toHaveProperty('longnameforexport')
      }
    )
  })

  it('should not mangle default webpackExports from module', function () {
    return import( './dir12/a?6').then(
      (module) => {
        expect(module).toHaveProperty('default')
      }
    )
  })

  it('should contain only webpackExports from module in context mode', function () {
    const x = 'b'
    return import( `./dir13/${x}`).then(
      (module) => {
        expect(module.usedExports).toEqual(['usedExports'])
      }
    )
  })
}

function testChunkLoading(load, expectedSyncInitial, expectedSyncRequested) {
  var sync = false
  var syncInitial = true
  var p = Promise.all([load('a'), load('b')]).then(function () {
    expect(syncInitial).toBe(expectedSyncInitial)
    sync = true
    var p = Promise.all([
      load('a').then(function (a) {
        expect(a).toEqual(
          nsObj({
            default: 'a',
          })
        )
        expect(sync).toBe(true)
      }),
      load('c').then(function (c) {
        expect(c).toEqual(
          nsObj({
            default: 'c',
          })
        )
        expect(sync).toBe(expectedSyncRequested)
      }),
    ])
    Promise.resolve()
      .then(function () {})
      .then(function () {})
      .then(function () {})
      .then(function () {
        sync = false
      })
    return p
  })
  Promise.resolve()
    .then(function () {})
    .then(function () {})
    .then(function () {})
    .then(function () {
      syncInitial = false
    })
  return p
}
