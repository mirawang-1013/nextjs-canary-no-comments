module.exports = {
  onDemandEntries: {
    
    maxInactiveAge: 1000 * 60 * 60,
  },
  generateEtags: process.env.GENERATE_ETAGS === 'true',
}
