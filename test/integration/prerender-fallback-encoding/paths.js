export default function getPaths(pathPrefix) {
  return [
    
    { params: { slug: '/my-post/' } },
    
    { params: { slug: '%2Fmy-post%2F' } },
    
    { params: { slug: '+my-post+' } },
    
    { params: { slug: '?my-post?' } },
    
    { params: { slug: '&my-post&' } },
    
    { params: { slug: '商業日語' } },
    { params: { slug: ' my-post ' } },
    { params: { slug: encodeURIComponent('商業日語') } },
    `${pathPrefix}/%2Fsecond-post%2F`,
    `${pathPrefix}/%2Bsecond-post%2B`,
    `${pathPrefix}/%26second-post%26`,
    `${pathPrefix}/mixed-${encodeURIComponent('商業日語')}`,
  ]
}
