import React, { useEffect, useState } from 'react'

type Album = {
  userId: number
  id: number
  title: string
}

type AlbumWithCount = Album & {
  photoCount: number
}

const AlbumsWithPhotoCount: React.FC = () => {
  const [albums, setAlbums] = useState<AlbumWithCount[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadAlbums = async () => {
    setLoading(true)
    setError(null)

    try {
      // 1. Загружаем список альбомов
      const albumsResponse = await fetch('https://jsonplaceholder.typicode.com/albums')

      if (!albumsResponse.ok) {
        throw new Error('Не удалось загрузить альбомы')
      }

      const albumsData: Album[] = await albumsResponse.json()

      // 2. Для каждого альбома параллельно грузим фото
      const albumsWithCount: AlbumWithCount[] = await Promise.all(
        albumsData.map(async (album) => {
          const photosResponse = await fetch(
            `https://jsonplaceholder.typicode.com/photos?albumId=${album.id}`,
          )

          if (!photosResponse.ok) {
            throw new Error(`Не удалось загрузить фото для альбома ${album.id}`)
          }

          const photos = await photosResponse.json()
          return {
            ...album,
            photoCount: photos.length,
          }
        }),
      )

      // 3. Сохраняем результат
      setAlbums(albumsWithCount)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Неизвестная ошибка')
    } finally {
      setLoading(false)
    }
  }

  // Загружаем при первом рендере (можно убрать и оставить только кнопку)
  useEffect(() => {
    loadAlbums()
  }, [])

  return (
    <div className="albums-container">
      <h2>Альбомы с количеством фото</h2>

      <button onClick={loadAlbums} disabled={loading}>
        Обновить альбомы
      </button>

      {/* Требование задания — показываем "Загрузка..." до получения данных */}
      {loading && <p>Загрузка...</p>}

      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}

      {!loading && !error && albums.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID альбома</th>
              <th>Название</th>
              <th>Количество фото</th>
            </tr>
          </thead>
          <tbody>
            {albums.map((album) => (
              <tr key={album.id}>
                <td>{album.id}</td>
                <td>{album.title}</td>
                <td>{album.photoCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default AlbumsWithPhotoCount
