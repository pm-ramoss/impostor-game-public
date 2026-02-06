import React from 'react';
import { useGame } from '@/contexts/GameContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FiCheckCircle, FiX, FiHome } from 'react-icons/fi';
import { useLocation } from 'wouter';

/**
 * Design Philosophy: Moderno Minimalista
 * - Tela de confirmação antes de revelar impostores
 * - Espaçamento generoso
 * - Tipografia clara
 * - Transições suaves
 */

export default function GameFinish() {
  const { gameState, revealImpostors, resetGame } = useGame();
  const [, setLocation] = useLocation();

  const handleFinalize = () => {
    revealImpostors();
    setLocation('/game-end');
  };

  const handleReturnHome = () => {
    resetGame(true); // keepPlayers = true para manter jogadores e impostorCount
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Todos os Jogadores Viram</h1>
            <p className="text-gray-600 mt-2">Pronto para revelar os impostores?</p>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <div className="container flex-1 py-12 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl">
          {/* Info Card */}
          <Card className="p-8 shadow-lg border-gray-200 mb-8 text-center animate-slide-up">
            <div className="flex justify-center mb-6">
              <FiCheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Todos os {gameState.players.length} jogadores viram suas informações!
            </h2>
            <p className="text-gray-600 mb-6">
              Agora é hora de revelar quem era o impostor. Clique em "Finalizar Rodada" para continuar.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div>
                <p className="text-gray-600 text-sm uppercase tracking-wide font-semibold mb-2">
                  Total de Jogadores
                </p>
                <p className="text-3xl font-bold text-blue-600">{gameState.players.length}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm uppercase tracking-wide font-semibold mb-2">
                  Impostores
                </p>
                <p className="text-3xl font-bold text-red-600">{gameState.impostorCount}</p>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <Button
              onClick={handleFinalize}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all font-semibold"
            >
              <FiCheckCircle className="w-5 h-5 mr-2" />
              Finalizar Rodada e Revelar Impostores
            </Button>
            <Button
              onClick={handleReturnHome}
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
