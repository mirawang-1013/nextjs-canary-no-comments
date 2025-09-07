const assert = require('assert')
var express = require('express'),
  cons = require('consolidate'),
  app = express()


app.engine('html', cons.swig)


app.set('view engine', 'html')
app.set('views', __dirname + '/fixtures' + '/html')

app.render(
  'index',
  {
    title: 'Consolidate.js',
  },
  function (err, rendered) {
    assert.ok(rendered.startsWith('<h1>Consolidate.js</h1>'))
  }
)
