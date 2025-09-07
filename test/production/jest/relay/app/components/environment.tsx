import { Environment, Network, RecordSource, Store } from 'relay-runtime'

async function fetchGraphQL(text, variables) {
  return new Promise((next) => {
    const res = () => {
      return next({ data: { viewer: { user: { id: '123', name: 'Foo' } } } })
    }

    setTimeout(res, 1000)
  })
}



async function fetchRelay(params, variables) {
  return await fetchGraphQL(params.text, variables)
}


export default new Environment({
  network: Network.create(fetchRelay),
  store: new Store(new RecordSource()),
})
