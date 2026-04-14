import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Card, Checkbox, Flex, Heading, Text, TextField } from '@radix-ui/themes'
import type { CreateTermekPayload } from '../types'

type FormState = {
  nev: string
  ar: string
  raktariDarabszam: string
  szin: string
  ertekeles: string
  kiadasEve: string
  publikalt: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

type ProductFormProps = {
  onCreate: (payload: CreateTermekPayload) => Promise<void>
  saving: boolean
}

const initialState: FormState = {
  nev: '',
  ar: '',
  raktariDarabszam: '',
  szin: '',
  ertekeles: '0',
  kiadasEve: '',
  publikalt: false,
}

export function ProductForm({ onCreate, saving }: ProductFormProps) {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<FormErrors>({})

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const validate = (value: FormState): FormErrors => {
    const nextErrors: FormErrors = {}
    const ar = Number(value.ar)
    const db = Number(value.raktariDarabszam)
    const ertekeles = Number(value.ertekeles)
    const ev = Number(value.kiadasEve)

    if (!value.nev.trim()) nextErrors.nev = 'A nev kotelezo.'
    if (!value.szin.trim()) nextErrors.szin = 'A szin kotelezo.'
    if (!value.ar || Number.isNaN(ar) || ar < 0) nextErrors.ar = 'Az ar legalabb 0 legyen.'
    if (!value.raktariDarabszam || Number.isNaN(db) || !Number.isInteger(db) || db < 0) {
      nextErrors.raktariDarabszam = 'Nem negativ egesz szam kell.'
    }
    if (!value.ertekeles || Number.isNaN(ertekeles) || ertekeles < 0 || ertekeles > 10) {
      nextErrors.ertekeles = '0 es 10 kozotti szam kell.'
    }
    if (!value.kiadasEve || Number.isNaN(ev) || !Number.isInteger(ev)) {
      nextErrors.kiadasEve = 'A kiadas eve egesz szam.'
    }

    return nextErrors
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    await onCreate({
      nev: form.nev.trim(),
      ar: Number(form.ar),
      raktariDarabszam: Number(form.raktariDarabszam),
      szin: form.szin.trim(),
      ertekeles: Number(form.ertekeles),
      kiadasEve: Number(form.kiadasEve),
      publikalt: form.publikalt,
    })

    setForm(initialState)
    setErrors({})
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="product-form" noValidate>
        <Heading size="4">Uj termek</Heading>

        <label>
          <Text as="div" size="2" mb="1">
            Nev
          </Text>
          <TextField.Root
            value={form.nev}
            onChange={(e) => updateField('nev', e.currentTarget.value)}
          />
          {errors.nev && <Text color="red" size="1">{errors.nev}</Text>}
        </label>

        <label>
          <Text as="div" size="2" mb="1">
            Ar
          </Text>
          <TextField.Root
            type="number"
            value={form.ar}
            onChange={(e) => updateField('ar', e.currentTarget.value)}
          />
          {errors.ar && <Text color="red" size="1">{errors.ar}</Text>}
        </label>

        <label>
          <Text as="div" size="2" mb="1">
            Raktari darabszam
          </Text>
          <TextField.Root
            type="number"
            value={form.raktariDarabszam}
            onChange={(e) => updateField('raktariDarabszam', e.currentTarget.value)}
          />
          {errors.raktariDarabszam && (
            <Text color="red" size="1">{errors.raktariDarabszam}</Text>
          )}
        </label>

        <label>
          <Text as="div" size="2" mb="1">
            Szin
          </Text>
          <TextField.Root
            value={form.szin}
            onChange={(e) => updateField('szin', e.currentTarget.value)}
          />
          {errors.szin && <Text color="red" size="1">{errors.szin}</Text>}
        </label>

        <label>
          <Text as="div" size="2" mb="1">
            Ertekeles (0-10)
          </Text>
          <TextField.Root
            type="number"
            value={form.ertekeles}
            onChange={(e) => updateField('ertekeles', e.currentTarget.value)}
          />
          {errors.ertekeles && <Text color="red" size="1">{errors.ertekeles}</Text>}
        </label>

        <label>
          <Text as="div" size="2" mb="1">
            Kiadas eve
          </Text>
          <TextField.Root
            type="number"
            value={form.kiadasEve}
            onChange={(e) => updateField('kiadasEve', e.currentTarget.value)}
          />
          {errors.kiadasEve && <Text color="red" size="1">{errors.kiadasEve}</Text>}
        </label>

        <Flex align="center" gap="2">
          <Checkbox
            checked={form.publikalt}
            onCheckedChange={(checked) =>
              setForm((prev) => ({ ...prev, publikalt: checked === true }))
            }
          />
          <Text size="2">Publikalt</Text>
        </Flex>

        <Button type="submit" disabled={saving}>
          {saving ? 'Mentes...' : 'Termek felvetele'}
        </Button>
      </form>
    </Card>
  )
}
