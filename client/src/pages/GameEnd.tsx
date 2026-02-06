import React from 'react';
import { useGame } from '@/contexts/GameContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FiRotateCcw, FiHome } from 'react-icons/fi';
import { useLocation } from 'wouter';

/**
 * Design Philosophy: Moderno Minimalista
 * - Celebração visual dos impostores
 * - Espaçamento generoso
 * - Tipografia clara e hierárquica
 * - Transições suaves
 */

export default function GameEnd() {
  const { gameState, resetGame } = useGame();
  const [, setLocation] = useLocation();

  const impostors = gameState.players.filter(p => p.isImpostor);

  const handleNewGame = () => {
    resetGame(true); // keepPlayers = true
    setLocation('/game-mode');
  };

  const handleHome = () => {
    resetGame(false); // keepPlayers = false
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container py-6">
          <h1 className="text-3xl font-bold text-gray-900">Partida Finalizada!</h1>
          <p className="text-gray-600 mt-2">Confira quem era o impostor</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container flex-1 py-12 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl">
          {/* Theme Reveal */}
          {gameState.currentTheme && (
            <div className="mb-8 p-6 bg-blue-50 border border-blue-300 rounded-lg animate-slide-up">
              <p className="text-sm text-blue-700 uppercase tracking-wide font-semibold mb-2">
                {gameState.gameMode === 'movies' && 'Filme/Série da Rodada'}
                {gameState.gameMode === 'animals' && 'Animal da Rodada'}
                {gameState.gameMode === 'words' && 'Palavra da Rodada'}
                {gameState.gameMode === 'professions' && 'Profissão da Rodada'}
                {gameState.gameMode === 'questions' && 'Pergunta da Rodada'}
              </p>
              <p className="text-lg font-semibold text-blue-900">{gameState.currentTheme}</p>
            </div>
          )}

          {/* Impostors Reveal */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              {impostors.length === 1 ? 'O Impostor Era:' : 'Os Impostores Eram:'}
            </h2>

            <div className="space-y-4 mb-8">
              {impostors.map((impostor, index) => (
                <Card
                  key={impostor.id}
                  className="p-6 shadow-lg border-red-300 bg-red-50 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xl font-bold">🎭</span>
                      </div>
                      <div>
                        <p className="text-sm text-red-700 uppercase tracking-wide font-semibold mb-1">
                          Impostor
                        </p>
                        <p className="text-2xl font-bold text-red-900">{impostor.name}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Regular Players */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Jogadores Normais
            </h3>

            <div className="space-y-3">
              {gameState.players
                .filter(p => !p.isImpostor)
                .map((player, index) => (
                  <Card
                    key={player.id}
                    className="p-4 shadow-sm border-green-300 bg-green-50 animate-slide-up"
                    style={{ animationDelay: `${(impostors.length + index) * 100}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">✓</span>
                      </div>
                      <p className="text-lg font-semibold text-green-900">{player.name}</p>
                    </div>
                  </Card>
                ))}
            </div>
          </div>

          {/* Stats */}
          <Card className="p-6 shadow-sm border-gray-200 mb-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm uppercase tracking-wide font-semibold mb-2">
                  Total de Jogadores
                </p>
                <p className="text-4xl font-bold text-blue-600">{gameState.players.length}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm uppercase tracking-wide font-semibold mb-2">
                  Impostores
                </p>
                <p className="text-4xl font-bold text-red-600">{impostors.length}</p>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <Button
              onClick={handleNewGame}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all font-semibold"
            >
              <FiRotateCcw className="w-5 h-5 mr-2" />
              Novo Jogo com Mesmos Jogadores
            </Button>
            <Button
              onClick={handleHome}
              variant="outline"
              className="w-full h-12 border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold"
            >
              <FiHome className="w-5 h-5 mr-2" />
              Voltar ao Início
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
