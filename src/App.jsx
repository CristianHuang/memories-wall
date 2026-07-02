import PolaroidCard from './components/PolaroidCard'
import { photos } from './data/photos'
import './App.css'

function App() {
  return (
    <div className="page">
      <div className="page-grain" aria-hidden="true" />

      <header className="hero">
        <h1>Mural de recuerdos</h1>
      </header>

      <main className="gallery">
        {photos.map((photo) => (
          <PolaroidCard
            key={photo.id}
            image={photo.image}
            caption={photo.caption}
            text={photo.text}
            rotation={photo.rotation}
          />
        ))}
      </main>

      <footer className="footer">
      <p>Hecho con cariño {"<3"}</p>
        {/* agrega mas fotos en src/data/photos.js */}
      </footer>
    </div>
  )
}

export default App
