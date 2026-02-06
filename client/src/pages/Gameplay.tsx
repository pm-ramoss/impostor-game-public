import React, { useState, useEffect } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FiEye, FiEyeOff, FiArrowRight, FiHome } from 'react-icons/fi';
import { useLocation } from 'wouter';
import animalsData from '@/data/animals.json';
import wordsData from '@/data/words.json';
import professionsData from '@/data/professions.json';
import questionsData from '@/data/questions.json';
import videogamesData from '@/data/videogames.json';
import { getPopularMovies, Movie } from '@/services/moviesService';

/**
 * Design Philosophy: Moderno Minimalista
 * - Foco na revelação dramática
 * - Espaçamento generoso
 * - Tipografia grande e legível
 * - Transições suaves
 */

interface GameContent {
  theme: string;
  impostorInfo: string;
  playersInfo: string;
  isHtml?: boolean;
}

export default function Gameplay() {
  const { gameState, nextPlayer, revealImpostors, setCurrentTheme, resetGame } = useGame();
  const [, setLocation] = useLocation();
  const [revealed, setRevealed] = useState(false);
  const [gameContent, setGameContent] = useState<GameContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [contentGenerated, setContentGenerated] = useState(false);

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const isLastPlayer = gameState.currentPlayerIndex === gameState.players.length - 1;
  const isImpostor = currentPlayer?.isImpostor || false;

  // Carregar filmes na primeira vez
  useEffect(() => {
    if (gameState.gameMode === 'movies' && movies.length === 0) {
      getPopularMovies().then(setMovies).catch(console.error);
    }
  }, [gameState.gameMode, movies.length]);

  // Resetar revealed quando muda de jogador
  useEffect(() => {
    setRevealed(false);
  }, [gameState.currentPlayerIndex]);

  // Gerar conteúdo do jogo - apenas na primeira rodada (currentPlayerIndex === 0)
  useEffect(() => {
    // Se já geramos conteúdo ou se não é o primeiro jogador, não gerar novamente
    if (contentGenerated || gameState.currentPlayerIndex !== 0) {
      // Se já temos tema, usar o mesmo para todos os jogadores
      if (gameState.currentTheme) {
        generateContentFromTheme();
        setLoading(false);
        return;
      }
    }

    const generateContent = async () => {
      setLoading(true);
      setRevealed(false);

      let theme = '';
      let impostorInfo = '';
      let playersInfo = '';
      let isHtml = false;

      const mode = gameState.gameMode;

      try {
        if (mode === 'movies') {
          // Filmes
          if (movies.length === 0) {
            setLoading(false);
            return;
          }

          // Filtrar apenas filmes não usados
          const availableMovies = movies.filter(m => !gameState.usedThemes.has(m.title));
          if (availableMovies.length === 0) {
            setLoading(false);
            return; // Todos os filmes já foram usados
          }
          
          const movie = availableMovies[Math.floor(Math.random() * availableMovies.length)];

          theme = movie.title;
          impostorInfo = `Gênero: ${movie.genre}`;
          playersInfo = `
            <div class="space-y-3">
              <div><strong>Título:</strong> ${movie.title}</div>
              <div><strong>Gênero:</strong> ${movie.genre}</div>
              <div><strong>Ano:</strong> ${movie.year}</div>
              <div><strong>Diretor:</strong> ${movie.director}</div>
              <div><strong>Atores:</strong> ${movie.actors?.join(', ')}</div>
              <div class="mt-4 pt-4 border-t border-gray-300">
                <strong>Sinopse:</strong>
                <p class="mt-2">${movie.synopsis}</p>
              </div>
            </div>
          `;
          isHtml = true;
        } else if (mode === 'animals') {
          // Animais
          const availableAnimals = animalsData.animals.filter(a => !gameState.usedThemes.has(a.name));
          if (availableAnimals.length === 0) {
            setLoading(false);
            return;
          }
          
          const animal = availableAnimals[Math.floor(Math.random() * availableAnimals.length)];
          theme = animal.name;
          impostorInfo = `${animal.characteristic}`;
          playersInfo = `${animal.name} (${animal.type})`;
        } else if (mode === 'words') {
          // Palavras
          const availableWords = wordsData.words.filter(w => !gameState.usedThemes.has(w));
          if (availableWords.length === 0) {
            setLoading(false);
            return;
          }
          
          const word = availableWords[Math.floor(Math.random() * availableWords.length)];
          theme = word;
          impostorInfo = 'Você é o impostor!';
          playersInfo = word;
        } else if (mode === 'professions') {
          // Profissões
          const availableProfessions = professionsData.professions.filter(p => !gameState.usedThemes.has(p.name));
          if (availableProfessions.length === 0) {
            setLoading(false);
            return;
          }
          const profession = availableProfessions[Math.floor(Math.random() * availableProfessions.length)];
          theme = profession.name;
          impostorInfo = `Ambiente: ${profession.workplace}`;
          playersInfo = `
            <div class="space-y-3">
              <div><strong>${profession.name}</strong></div>
              <div>${profession.description}</div>
            </div>
          `;
          isHtml = true;
        } else if (mode === 'videogames') {
          const availableVideogames = videogamesData.videogames.filter(v => !gameState.usedThemes.has(v.name));
          if (availableVideogames.length === 0) {
            setLoading(false);
            return;
          }
          
          const videogame = availableVideogames[Math.floor(Math.random() * availableVideogames.length)];
          theme = videogame.name;
          impostorInfo = `Genero: ${videogame.genre}`;
          playersInfo = `
            <div class="space-y-3">
              <div><strong>Jogo:</strong> ${videogame.name}</div>
              <div><strong>Plataforma:</strong> ${videogame.platform}</div>
              <div class="mt-4 pt-4 border-t border-gray-300">
                <strong>Descricao:</strong>
                <p class="mt-2">${videogame.description}</p>
              </div>
            </div>
          `;
          isHtml = true;
        } else if (mode === 'questions') {
          // Perguntas - ambos recebem a mesma pergunta, não sabem se são impostores
          const availableQuestions = questionsData.questions.filter(q => !gameState.usedThemes.has(q.impostor));
          if (availableQuestions.length === 0) {
            setLoading(false);
            return;
          }
          
          const questionPair = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
          theme = questionPair.impostor; // Armazenar a pergunta do impostor como tema
          impostorInfo = questionPair.impostor;
          playersInfo = questionPair.players;
        }

        setCurrentTheme(theme);
        setGameContent({
          theme,
          impostorInfo: isImpostor ? impostorInfo : playersInfo,
          playersInfo: playersInfo,
          isHtml,
        });
        setContentGenerated(true);
      } catch (error) {
        console.error('Erro ao gerar conteúdo:', error);
      } finally {
        setLoading(false);
      }
    };

    generateContent();
  }, [gameState.currentPlayerIndex, gameState.gameMode, gameState.usedThemes, isImpostor, movies, setCurrentTheme, contentGenerated, gameState.currentTheme]);

  // Função para gerar conteúdo a partir do tema armazenado
  const generateContentFromTheme = () => {
    const theme = gameState.currentTheme;
    const mode = gameState.gameMode;
    let impostorInfo = '';
    let playersInfo = '';
    let isHtml = false;

    if (mode === 'movies') {
      const movie = movies.find(m => m.title === theme);
      if (movie) {
        impostorInfo = `Gênero: ${movie.genre}`;
        playersInfo = `
          <div class="space-y-3">
            <div><strong>Título:</strong> ${movie.title}</div>
            <div><strong>Gênero:</strong> ${movie.genre}</div>
            <div><strong>Ano:</strong> ${movie.year}</div>
            <div><strong>Diretor:</strong> ${movie.director}</div>
            <div><strong>Atores:</strong> ${movie.actors?.join(', ')}</div>
            <div class="mt-4 pt-4 border-t border-gray-300">
              <strong>Sinopse:</strong>
              <p class="mt-2">${movie.synopsis}</p>
            </div>
          </div>
        `;
        isHtml = true;
      }
    } else if (mode === 'animals') {
      const animal = animalsData.animals.find(a => a.name === theme);
      if (animal) {
        impostorInfo = `${animal.characteristic}`;
        playersInfo = `${animal.name} (${animal.type})`;
      }
    } else if (mode === 'words') {
      impostorInfo = 'Você é o impostor!';
      playersInfo = theme;
    } else if (mode === 'professions') {
      const profession = professionsData.professions.find(p => p.name === theme);
      if (profession) {
        impostorInfo = `Ambiente: ${profession.workplace}`;
        playersInfo = `
          <div class="space-y-3">
            <div><strong>${profession.name}</strong></div>
            <div>${profession.description}</div>
          </div>
        `;
        isHtml = true;
      }
    } else if (mode === 'videogames') {
      const videogame = videogamesData.videogames.find(v => v.name === theme);
      if (videogame) {
        impostorInfo = `Genero: ${videogame.genre}`;
        playersInfo = `
          <div class="space-y-3">
            <div><strong>Jogo:</strong> ${videogame.name}</div>
            <div><strong>Plataforma:</strong> ${videogame.platform}</div>
            <div class="mt-4 pt-4 border-t border-gray-300">
              <strong>Descricao:</strong>
              <p class="mt-2">${videogame.description}</p>
            </div>
          </div>
        `;
        isHtml = true;
      }
    } else if (mode === 'questions') {
      const questionPair = questionsData.questions.find(q => 
        q.impostor === theme || q.players === theme
      );
      if (questionPair) {
        impostorInfo = questionPair.impostor;
        playersInfo = questionPair.players;
      }
    }

    setGameContent({
      theme,
      impostorInfo: isImpostor ? impostorInfo : playersInfo,
      playersInfo: playersInfo,
      isHtml,
    });
  };

  const handleReveal = () => {
    setRevealed(true);
  };

  const handleNext = () => {
    if (isLastPlayer) {
      setLocation('/game-finish');
    } else {
      nextPlayer();
    }
  };

  const handleCancel = () => {
    resetGame(false);
    setLocation('/');
  };

  if (loading || !gameContent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex items-center justify-center animate-fade-in">
        <Card className="p-8 shadow-lg border-gray-200">
          <p className="text-center text-gray-600">Carregando próximo jogador...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Rodada em Andamento</h1>
            <p className="text-gray-600 mt-2">
              Jogador {gameState.currentPlayerIndex + 1} de {gameState.players.length}
            </p>
          </div>
          <Button
            onClick={handleCancel}
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-gray-900"
            title="Cancelar e voltar ao início"
          >
            <FiHome className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container flex-1 py-12 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl">
          {/* Player Name Card */}
          <Card className="p-8 shadow-lg border-gray-200 mb-8 text-center animate-slide-up">
            <p className="text-gray-600 text-sm uppercase tracking-wide font-semibold mb-4">
              Nome do Jogador
            </p>
            <h2 className="text-5xl font-bold text-blue-600 mb-2">{currentPlayer?.name}</h2>
            <p className="text-gray-500">Passe o telefone para este jogador</p>
          </Card>

          {/* Reveal Button or Revealed Content */}
          {!revealed ? (
            <div className="text-center mb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <Button
                onClick={handleReveal}
                className="h-16 px-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all text-lg font-semibold"
              >
                <FiEye className="w-6 h-6 mr-3" />
                Revelar Informação
              </Button>
              <p className="text-gray-500 text-sm mt-4">Clique para revelar a informação</p>
            </div>
          ) : (
            <div className="space-y-6 mb-8 animate-fade-in">
              {gameState.gameMode !== 'questions' && (
                <div className={`p-6 rounded-lg border-2 text-center animate-slide-up ${
                  isImpostor ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'
                }`}>
                  <p className={`text-sm uppercase tracking-widest font-bold mb-2 ${
                    isImpostor ? 'text-red-700' : 'text-green-700'
                  }`}>
                    {isImpostor ? 'Você é o Impostor!' : 'Você é um Jogador Normal'}
                  </p>
                </div>
              )}
              {gameState.gameMode === 'questions' && (
                <div className="p-6 rounded-lg border-2 text-center animate-slide-up bg-blue-50 border-blue-300">
                  <p className="text-sm uppercase tracking-widest font-bold mb-2 text-blue-700">
                    Responda a pergunta
                  </p>
                </div>
              )}

              {/* Information Card */}
              <Card className="p-8 shadow-lg border-gray-200 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <p className="text-gray-600 text-sm uppercase tracking-wide font-semibold mb-4">
                  {isImpostor ? 'Informação do Impostor' : 'Informação dos Jogadores'}
                </p>
                <div className="text-lg font-semibold text-gray-900">
                  {gameContent.isHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: gameContent.impostorInfo }} />
                  ) : (
                    <div className="whitespace-pre-wrap">{gameContent.impostorInfo}</div>
                  )}
                </div>
              </Card>

              {/* Next Button */}
              <Button
                onClick={handleNext}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all font-semibold animate-slide-up"
                style={{ animationDelay: '200ms' }}
              >
                {isLastPlayer ? (
                  <>
                    Próximo: Finalizar Rodada
                    <FiArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    Próximo Jogador
                    <FiArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Progress Bar */}
          <div className="mt-12 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-600 font-semibold uppercase">Progresso</p>
              <p className="text-xs text-gray-600">
                {gameState.currentPlayerIndex + 1} / {gameState.players.length}
              </p>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{
                  width: `${((gameState.currentPlayerIndex + 1) / gameState.players.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
