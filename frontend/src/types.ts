export type Termek = {
  id: number
  nev: string
  ar: number
  raktariDarabszam: number
  szin: string
  ertekeles: number
  kiadasEve: number
  publikalt: boolean
}

export type CreateTermekPayload = {
  nev: string
  ar: number
  raktariDarabszam: number
  szin: string
  ertekeles: number
  kiadasEve: number
  publikalt: boolean
}
