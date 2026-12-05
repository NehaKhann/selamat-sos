export type FireStation = {
  name: string
  state: string
  latitude: number
  longitude: number
  year?: number
  category?: string
}

const source = 'https://scharms.planmalaysia.gov.my/arcgis/rest/services/SCHARMS/DataLuar/MapServer/1/query'
let stationsRequest: Promise<FireStation[]> | undefined

function readStations(payload: unknown): FireStation[] {
  if (!payload || typeof payload !== 'object' || !('features' in payload) || !Array.isArray(payload.features)) {
    throw new Error('Station data is not available.')
  }
  return payload.features.flatMap((feature: unknown) => {
    if (!feature || typeof feature !== 'object' || !('attributes' in feature)) return []
    const row = feature.attributes as Record<string, unknown>
    const latitude = row.Latitud == null || row.Latitud === '' ? NaN : Number(row.Latitud)
    const longitude = row.Longitud == null || row.Longitud === '' ? NaN : Number(row.Longitud)
    if (row.Jenis !== 'BBP' || typeof row.Nama !== 'string' || !Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return []
    return [{
      name: row.Nama,
      state: typeof row.Negeri === 'string' ? row.Negeri : '',
      latitude,
      longitude,
      ...(Number.isFinite(Number(row.Tahun)) && Number(row.Tahun) > 0 ? { year: Number(row.Tahun) } : {}),
      ...(typeof row.Kategori === 'string' ? { category: row.Kategori } : {}),
    }]
  })
}

export function getFireStations(): Promise<FireStation[]> {
  stationsRequest ??= (async () => {
    const params = new URLSearchParams({
      where: "Jenis = 'BBP'",
      outFields: 'Nama,Negeri,Latitud,Longitud,Tahun,Kategori,Jenis',
      returnGeometry: 'false',
      orderByFields: 'Nama',
      f: 'json',
    })
    const response = await fetch(`${source}?${params}`, { headers: { Accept: 'application/json' }, cache: 'no-store', signal: AbortSignal.timeout(12000) })
    if (!response.ok) throw new Error('Station data could not be loaded.')
    const result = readStations(await response.json())
    if (!result.length) throw new Error('No station coordinates were returned.')
    return result
  })().catch(error => {
    stationsRequest = undefined
    throw error
  })
  return stationsRequest
}

export function distanceKm(from: Pick<FireStation, 'latitude' | 'longitude'>, to: Pick<FireStation, 'latitude' | 'longitude'>) {
  const radians = (degrees: number) => degrees * Math.PI / 180
  const dLat = radians(to.latitude - from.latitude)
  const dLon = radians(to.longitude - from.longitude)
  const a = Math.min(1, Math.sin(dLat / 2) ** 2 + Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(dLon / 2) ** 2)
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}
