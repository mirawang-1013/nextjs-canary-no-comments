import execa from 'execa'
import { existsSync } from 'fs'
import { writeFile, readFile, unlink } from 'fs/promises'
import { join } from 'path'


type ChangesetStatusJson = {
  changesets: {
    releases: {
      name: string
      type: string
      summary: string
      id: string
    }[]
  }[]
  releases: {
    name: string
    type: string
    oldVersion: string
    changesets: string[]
    newVersion: string
  }[]
}

async function versionPackages() {
  const preConfigPath = join(process.cwd(), '.changeset', 'pre.json')

  
  if (existsSync(preConfigPath)) {
    if (require(preConfigPath).mode !== 'exit') {
      
      
      await execa('pnpm', ['changeset', 'pre', 'exit'], {
        stdio: 'inherit',
      })
    }
  }

  
  
  const releaseType = process.env.RELEASE_TYPE
  switch (releaseType) {
    case 'canary': {
      
      await execa('pnpm', ['changeset', 'pre', 'enter', 'canary'], {
        stdio: 'inherit',
      })

      console.log(
        '▲   Preparing to bump the canary version, checking if there are any changesets.'
      )

      
      
      await execa('pnpm', [
        'changeset',
        'status',
        '--output',
        './changeset-status.json',
      ])

      let hasNextChangeset = false
      if (existsSync('./changeset-status.json')) {
        const changesetStatus: ChangesetStatusJson = JSON.parse(
          await readFile('./changeset-status.json', 'utf8')
        )

        console.log('▲   Changeset Status:')
        console.log(changesetStatus)

        hasNextChangeset =
          changesetStatus.releases.find(
            (release) => release.name === 'next'
          ) !== undefined

        await unlink('./changeset-status.json')
      }

      if (!hasNextChangeset) {
        console.log(
          '▲   No changesets found for `next`, creating an empty changeset.'
        )
        
        
        await writeFile(
          join(process.cwd(), '.changeset', `next-canary-${Date.now()}.md`),
          `---\n'next': patch\n---`
        )
      }
      break
    }
    case 'release-candidate': {
      
      await execa('pnpm', ['changeset', 'pre', 'enter', 'rc'], {
        stdio: 'inherit',
      })
      break
    }
    case 'stable': {
      
      
      break
    }
    default: {
      throw new Error(`Invalid release type: ${releaseType}`)
    }
  }

  await execa('pnpm', ['changeset', 'version'], {
    stdio: 'inherit',
  })
  
  
  await execa('pnpm', ['install', '--no-frozen-lockfile'], {
    stdio: 'inherit',
  })
}

versionPackages()
