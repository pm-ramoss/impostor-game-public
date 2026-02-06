import React, { useState, useEffect } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { FiX, FiPlus, FiArrowRight, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { useLocation } from 'wouter';

import logo from '../assets/logo.png'

/**
 * Design Philosophy: Moderno Minimalista
 * - Espaçamento generoso entre elementos
 * - Tipografia hierárquica clara
 * - Cartões com sombra sutil
 * - Transições suaves em todas as ações
 */

export default function PlayersSetup() {
  const { gameState, addPlayer, removePlayer, setImpostorCount } = useGame();
  const [, setLocation] = useLocation();
  const [playerName, setPlayerName] = useState('');
  const [error, setError] = useState('');
  const [players, setPlayers] = useState(gameState.players);

  useEffect(() => {
    setPlayers(gameState.players);
  }, [gameState.players]);

  // Se o jogo já começou, redirecionar para gameplay
  useEffect(() => {
    if (gameState.gameStarted) {
      setLocation('/gameplay');
    }
  }, [gameState.gameStarted, setLocation]);

  const maxImpostors = gameState.players.length < 6 ? 1 : 3;
  const canStartGame = gameState.players.length >= 3 && gameState.impostorCount > 0;

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!playerName.trim()) {
      setError('Digite um nome para o jogador');
      return;
    }

    if (gameState.players.some(p => p.name.toLowerCase() === playerName.toLowerCase())) {
      setError('Este nome já foi adicionado');
      return;
    }

    addPlayer(playerName.trim());
    setPlayerName('');
  };

  const handleContinue = () => {
    setLocation('/game-mode');
  };

  const movePlayerUp = (index: number) => {
    if (index > 0) {
      const newPlayers = [...players];
      [newPlayers[index], newPlayers[index - 1]] = [newPlayers[index - 1], newPlayers[index]];
      setPlayers(newPlayers);
    }
  };

  const movePlayerDown = (index: number) => {
    if (index < players.length - 1) {
      const newPlayers = [...players];
      [newPlayers[index], newPlayers[index + 1]] = [newPlayers[index + 1], newPlayers[index]];
      setPlayers(newPlayers);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container py-6">
          <img src={logo} alt="Jogo do Impostor" className="h-20 object-contain" />
          <p className="text-gray-600 mt-2">Adicione os jogadores para começar</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container flex-1 py-8 flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card className="p-6 shadow-sm border-gray-200">
              <form onSubmit={handleAddPlayer} className="space-y-4">
                <div>
                  <label htmlFor="playerName" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Jogador
                  </label>
                  <div className="flex gap-2">
                    <Input
                      id="playerName"
                      type="text"
                      placeholder="Digite o nome..."
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      className="flex-1 h-11 bg-gray-50 border-gray-300"
                    />
                    <Button
                      type="submit"
                      className="h-11 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all"
                    >
                      <FiPlus className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                {players.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-3">
                      Jogadores Adicionados ({players.length})
                    </p>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {players.map((player, index) => (
                        <div
                          key={player.id}
                          className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                        >
                          <span className="font-medium text-gray-900">{index + 1}. {player.name}</span>
                          <div className="flex gap-1">
                            {index > 0 && (
                              <button
                                type="button"
                                onClick={() => movePlayerUp(index)}
                                className="p-1 hover:bg-blue-100 rounded-lg transition-colors text-gray-500 hover:text-blue-600"
                                title="Mover para cima"
                              >
                                <FiArrowUp className="w-4 h-4" />
                              </button>
                            )}
                            {index < players.length - 1 && (
                              <button
                                type="button"
                                onClick={() => movePlayerDown(index)}
                                className="p-1 hover:bg-blue-100 rounded-lg transition-colors text-gray-500 hover:text-blue-600"
                                title="Mover para baixo"
                              >
                                <FiArrowDown className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => removePlayer(player.id)}
                              className="p-1 hover:bg-red-100 rounded-lg transition-colors text-gray-500 hover:text-red-600"
                            >
                              <FiX className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            </Card>
          </div>

          {/* Sidebar - Impostors Selection */}
          <div className="lg:col-span-1">
            <Card className="p-6 shadow-sm border-gray-200 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Impostores</h2>
              
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-600">
                    {gameState.players.length < 6
                      ? 'Com menos de 6 jogadores: máximo 1 impostor'
                      : 'Com 6 ou mais jogadores: máximo 3 impostores'}
                  </p>
                </div>

                <div className="space-y-2">
                  {Array.from({ length: maxImpostors }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      onClick={() => setImpostorCount(num)}
                      className={`w-full p-3 rounded-lg font-medium transition-all ${
                        gameState.impostorCount === num
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {num} Impostor{num > 1 ? 'es' : ''}
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-3">
                    Total: {gameState.players.length} jogadores
                  </p>
                  <Button
                    onClick={handleContinue}
                    disabled={!canStartGame}
                    className={`w-full h-11 transition-all ${
                      canStartGame
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      Continuar
                      <FiArrowRight className="w-4 h-4" />
                    </span>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
