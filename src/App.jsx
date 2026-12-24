import { useState } from 'react';
import { photos } from './data/photos';
import { useFavorites } from './hooks/useFavorites';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import EnvelopeScreen from './components/EnvelopeScreen';
import MainMenu from './components/MainMenu';
import MovieMode from './components/MovieMode';
import MovieEnding from './components/MovieEnding';
import GalleryMode from './components/GalleryMode';

export default function App() {
  const [screen, setScreen] = useState('envelope');
  const [letterOpenedDirectly, setLetterOpenedDirectly] = useState(false);
  const [movieSessionKey, setMovieSessionKey] = useState(0);

  const { favoriteIds, isFavorite, toggleFavorite, favoritesCount } = useFavorites();
  const music = useBackgroundMusic();

  const handleOpenMenu = () => {
    music.pause();
    setScreen('menu');
  };

  const handleOpenLetterAgain = () => {
    music.pause();
    setLetterOpenedDirectly(true);
    setScreen('envelope');
  };

  const handleStartMovie = () => {
    setMovieSessionKey((k) => k + 1);
    music.play();
    setScreen('movie');
  };

  const handleFinishMovie = () => {
    setScreen('ending');
  };

  const handleOpenGallery = () => {
    music.pause();
    setScreen('gallery');
  };

  if (screen === 'envelope') {
    return (
      <EnvelopeScreen
        initialOpened={letterOpenedDirectly}
        onContinue={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'movie') {
    return (
      <MovieMode
        key={movieSessionKey}
        photos={photos}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        isMusicPlaying={music.isPlaying}
        onToggleMusic={music.toggle}
        onFinish={handleFinishMovie}
        onBack={handleOpenMenu}
      />
    );
  }

  if (screen === 'ending') {
    return (
      <MovieEnding
        isMusicPlaying={music.isPlaying}
        onToggleMusic={music.toggle}
        onReplay={handleStartMovie}
        onGoToGallery={handleOpenGallery}
        onBackToMenu={handleOpenMenu}
      />
    );
  }

  if (screen === 'gallery') {
    return (
      <GalleryMode
        photos={photos}
        favoriteIds={favoriteIds}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        onBack={handleOpenMenu}
      />
    );
  }

  return (
    <MainMenu
      totalPhotos={photos.length}
      favoritesCount={favoritesCount}
      onOpenMovie={handleStartMovie}
      onOpenGallery={handleOpenGallery}
      onOpenLetter={handleOpenLetterAgain}
    />
  );
}
