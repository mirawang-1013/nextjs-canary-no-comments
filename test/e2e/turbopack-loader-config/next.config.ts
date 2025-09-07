export default {
  turbopack: {
    rules: {
      
      'foo.js': {
        condition: {},
        
        loaders: ['./webpack-loader-replace-with-stub.cjs'],
      },
      'bar.js': [
        
        {
          condition: 'foreign',
          loaders: [
            {
              loader: './webpack-loader-replace-with-stub.cjs',
              options: { returnValue: 'foreign' },
            },
          ],
        },
        
        {
          condition: {
            not: { content: /export/ },
          },
          loaders: [
            {
              loader: './webpack-loader-replace-with-stub.cjs',
              options: { returnValue: 'missing export' },
            },
          ],
        },
        
        {
          condition: {
            any: [
              {
                all: ['development', { not: { not: { content: /export/ } } }],
              },
            ],
          },
          loaders: [
            {
              loader: './webpack-loader-replace-with-stub.cjs',
              options: { returnValue: 'has export substring on dev' },
            },
          ],
        },
        
        {
          condition: {
            all: [{ not: 'development' }, { content: /export/ }],
          },
          loaders: [
            {
              loader: './webpack-loader-replace-with-stub.cjs',
              options: { returnValue: 'has export substring on prod' },
            },
          ],
        },
      ],
    },
  },
}
