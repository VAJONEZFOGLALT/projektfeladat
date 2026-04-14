import { Badge, Button, Card, Flex, Heading, Text } from '@radix-ui/themes'
import type { Termek } from '../types'

type ProductCardProps = {
  termek: Termek
  onDelete: (id: number) => Promise<void>
  onIncreaseStock: (id: number) => Promise<void>
  onDecreaseStock: (id: number) => Promise<void>
  onPublish: (id: number) => Promise<void>
  onUnpublish: (id: number) => Promise<void>
  onSetColor: (id: number, color: string) => Promise<void>
  onSetRating: (id: number, rating: number) => Promise<void>
  busy: boolean
}

const colorOptions = ['piros', 'kek', 'zold', 'sarga', 'fekete']

export function ProductCard({
  termek,
  onDelete,
  onIncreaseStock,
  onDecreaseStock,
  onPublish,
  onUnpublish,
  onSetColor,
  onSetRating,
  busy,
}: ProductCardProps) {
  return (
    <Card>
      <Flex direction="column" gap="3">
        <Flex align="center" justify="between">
          <Heading size="4">{termek.nev}</Heading>
          <Badge color={termek.publikalt ? 'green' : 'gray'}>
            {termek.publikalt ? 'Publikalt' : 'Nem publikalt'}
          </Badge>
        </Flex>

        <Text size="2">Azonosito: {termek.id}</Text>
        <Text size="2">Ar: {termek.ar}</Text>
        <Text size="2">Raktari darabszam: {termek.raktariDarabszam}</Text>
        <Text size="2">Szin: {termek.szin}</Text>
        <Text size="2">Ertekeles: {termek.ertekeles === 0 ? 'Nincs ertekelve' : termek.ertekeles}</Text>
        <Text size="2">Kiadas eve: {termek.kiadasEve}</Text>

        <Flex gap="2" wrap="wrap">
          <Button size="1" variant="soft" disabled={busy} onClick={() => void onIncreaseStock(termek.id)}>
            +1 raktar
          </Button>
          <Button size="1" variant="soft" disabled={busy} onClick={() => void onDecreaseStock(termek.id)}>
            -1 raktar
          </Button>
          {termek.publikalt ? (
            <Button size="1" variant="soft" color="orange" disabled={busy} onClick={() => void onUnpublish(termek.id)}>
              Publikalas visszavonasa
            </Button>
          ) : (
            <Button size="1" variant="soft" color="green" disabled={busy} onClick={() => void onPublish(termek.id)}>
              Publikalas
            </Button>
          )}
          <Button size="1" variant="soft" color="red" disabled={busy} onClick={() => void onDelete(termek.id)}>
            Torles
          </Button>
        </Flex>

        <Flex direction="column" gap="1">
          <Text size="2" weight="medium">Szin modositasa</Text>
          <Flex gap="3" wrap="wrap">
            {colorOptions.map((color) => (
              <label key={color} className="color-choice">
                <input
                  type="radio"
                  name={`color-${termek.id}`}
                  value={color}
                  checked={termek.szin === color}
                  disabled={busy}
                  onChange={() => void onSetColor(termek.id, color)}
                />
                <span>{color}</span>
              </label>
            ))}
          </Flex>
        </Flex>

        <Flex direction="column" gap="1">
          <Text size="2" weight="medium">Ertekeles (1-10)</Text>
          <Flex gap="1" wrap="wrap">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
              <Button
                key={rating}
                size="1"
                variant={termek.ertekeles === rating ? 'solid' : 'outline'}
                disabled={busy}
                onClick={() => void onSetRating(termek.id, rating)}
              >
                {'*'.repeat(rating)}
              </Button>
            ))}
          </Flex>
        </Flex>
      </Flex>
    </Card>
  )
}
