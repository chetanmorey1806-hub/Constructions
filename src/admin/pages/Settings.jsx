import { useEffect, useState } from 'react'
import Icon from '../../components/Icon.jsx'
import * as store from '../db/storage.js'
import { clearFiles, totalBytes } from '../db/files.js'
import { seedDatabase } from '../db/seed.js'
import { fileSize } from '../db/schema.js'
import { Card, ConfirmButton, PageHead } from '../components/ui.jsx'

export default function Settings() {
  const [records, setRecords] = useState(0)
  const [files, setFiles] = useState(0)
  const [note, setNote] = useState('')

  const refresh = () => {
    setRecords(store.usageBytes())
    totalBytes().then(setFiles)
  }

  useEffect(refresh, [])

  const counts = store.COLLECTIONS.map((c) => ({ name: c, n: store.all(c).length }))

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(store.exportAll(), null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gharkam-admin-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setNote('Records exported. Uploaded files are not included in the JSON.')
  }

  const reseed = () => {
    seedDatabase({ force: true })
    refresh()
    setNote('Demo data restored.')
  }

  const wipe = async () => {
    store.clearAll()
    await clearFiles()
    refresh()
    setNote('Everything cleared. Reload the page to seed demo data again.')
  }

  return (
    <>
      <PageHead title="Settings" subtitle="Storage, demo data and a note on what lives where" />

      {note && (
        <div className="anotice anotice--ok">
          <Icon name="check" size={16} strokeWidth={2.6} />
          {note}
        </div>
      )}

      <div className="agrid agrid--sidebar">
        <div className="astack">
          <Card title="Stored data">
            <div className="atable-wrap">
              <table className="atable">
                <thead>
                  <tr>
                    <th>Collection</th>
                    <th className="num">Records</th>
                  </tr>
                </thead>
                <tbody>
                  {counts.map((c) => (
                    <tr key={c.name}>
                      <td style={{ textTransform: 'capitalize' }}>{c.name}</td>
                      <td className="num astrong">{c.n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="ausage">
              <div>
                <span className="amuted">Records (localStorage)</span>
                <strong>{fileSize(records)}</strong>
              </div>
              <div>
                <span className="amuted">Uploaded files (IndexedDB)</span>
                <strong>{fileSize(files)}</strong>
              </div>
            </div>
          </Card>

          <Card title="Data management">
            <div className="alinks alinks--row">
              <button type="button" className="abtn abtn--ghost" onClick={exportJson}>
                <Icon name="doc" size={16} />
                Export records as JSON
              </button>
              <button type="button" className="abtn abtn--ghost" onClick={reseed}>
                <Icon name="renovate" size={16} />
                Restore demo data
              </button>
              <ConfirmButton
                label="Erase everything"
                question="Delete every customer, project, plot, drawing, payment and uploaded file from this browser? This cannot be undone."
                onConfirm={wipe}
              />
            </div>
          </Card>
        </div>

        <div className="astack">
          <Card title="Where the data lives">
            <p className="anote">
              Records are kept in this browser's <strong>localStorage</strong> and uploaded files in{' '}
              <strong>IndexedDB</strong>. Nothing is sent to a server, so the data is visible only on this
              machine and this browser profile, and clearing site data will remove it.
            </p>
            <p className="anote">
              Open tabs stay in sync with each other, but two different computers will each have their own
              copy.
            </p>
          </Card>

          <Card title="Before real use">
            <ul className="achecklist">
              <li>
                <Icon name="shield" size={15} />
                <span>
                  <strong>Do not store Aadhaar numbers here.</strong> Browser storage is unencrypted and
                  readable by anything running on this machine. The field exists because it was in the spec,
                  and it is masked in the UI, but a server with proper access control is the right home for it.
                </span>
              </li>
              <li>
                <Icon name="people" size={15} />
                <span>There is no login. Anyone who opens this browser can see and edit everything.</span>
              </li>
              <li>
                <Icon name="clock" size={15} />
                <span>Export regularly — a browser data wipe takes the whole database with it.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  )
}
