import { useEffect, useState } from 'react'
import { Container, Grid, Heading, Text } from '@radix-ui/themes'
import { ProductCard } from './components/ProductCard'
import { ProductForm } from './components/ProductForm'
import type { CreateTermekPayload, Termek } from './types'
import './App.css'

const API_URL = 'http://localhost:3000/termek'

function App() {
  const [termekek, setTermekek] = useState<Termek[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [error, setError] = useState('')

  const fetchTermekek = async () => {
    setLoading(true)

    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Nem sikerult lekerdezni a termekeket.')
      }

      const data: Termek[] = await response.json()
      setTermekek(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Varatlan hiba tortent.')
    } finally {
      setLoading(false)
    }
  }

  const createTermek = async (payload: CreateTermekPayload) => {
    setSaving(true)
    setError('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('A mentes nem sikerult.')
      }

      await fetchTermekek()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Varatlan hiba tortent.')
      throw e
    } finally {
      setSaving(false)
    }
  }

  const runAction = async (id: number, path: string, options?: RequestInit) => {
    setBusyId(id)
    setError('')

    try {
      const response = await fetch(`${API_URL}/${id}${path}`, {
        method: 'PATCH',
        ...options,
      })

      if (!response.ok) {
        throw new Error('A muvelet nem sikerult.')
      }

      await fetchTermekek()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Varatlan hiba tortent.')
    } finally {
      setBusyId(null)
    }
  }

  const deleteTermek = async (id: number) => {
    setBusyId(id)
    setError('')

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('A torles nem sikerult.')
      }

      await fetchTermekek()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Varatlan hiba tortent.')
    } finally {
      setBusyId(null)
    }
  }

  useEffect(() => {
    void fetchTermekek()
  }, [])

  return (
    <Container size="3" className="app-shell" px="4" py="6">
      <Heading size="7" mb="5">
        Termekek
      </Heading>

      <div className="main-layout">
        <div className="left-column">
          <ProductForm onCreate={createTermek} saving={saving} />

          {error && (
            <Text color="red" mt="3">
              {error}
            </Text>
          )}
        </div>

        <div className="right-column">
          {loading ? (
            <Text>Betoltes...</Text>
          ) : (
            <Grid columns={{ initial: '1', md: '2' }} gap="4">
              {termekek.map((termek) => (
                <ProductCard
                  key={termek.id}
                  termek={termek}
                  busy={busyId === termek.id}
                  onDelete={deleteTermek}
                  onIncreaseStock={(id) => runAction(id, '/stock/increase')}
                  onDecreaseStock={(id) => runAction(id, '/stock/decrease')}
                  onPublish={(id) => runAction(id, '/publish')}
                  onUnpublish={(id) => runAction(id, '/unpublish')}
                  onSetColor={(id, color) =>
                    runAction(id, '/color', {
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ szin: color }),
                    })
                  }
                  onSetRating={(id, rating) =>
                    runAction(id, '/rating', {
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ ertekeles: rating }),
                    })
                  }
                />
              ))}
            </Grid>
          )}
        </div>
      </div>
    </Container>
  )
}

export default App
