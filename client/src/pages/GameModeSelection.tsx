import React from 'react';
import { useGame, GameMode } from '@/contexts/GameContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FiHome, FiPlay } from 'react-icons/fi';
import { useLocation } from 'wouter';
import {
  MdLocalMovies,
  MdPets,
  MdSpaceBar,
  MdWork,
  MdQuestionAnswer,
} from 'react-icons/md';
import { IoGameController } from "react-icons/io5";

/**
 * Design Philosophy: Moderno Minimalista
 * - Cards com ícones grandes e descritivos
 * - Espaçamento generoso
 * - Transições suaves ao selecionar
 * - Tipografia clara e hierárquica
 */

interface GameModeOption {
  id: GameMode;
  title: string;
  description: string;
  icon: React.ReactNode;
  impostorInfo: string;
  playersInfo: string;
}

const gameModes: GameModeOption[] = [
  {
    id: 'movies',
    title: 'Filmes e Séries',
    description: 'Adivinhe o filme ou série baseado em dicas',
    icon: <MdLocalMovies className="w-12 h-12" />,
    impostorInfo: 'Vê apenas o gênero',
    playersInfo: 'Veem nome, gênero, ano, diretor, atores e sinopse',
  },
  {
    id: 'videogames',
    title: 'Videogames',
    description: 'Adivinhe o jogo pela plataforma e descrição',
    icon: <IoGameController className="w-12 h-12" />,
    impostorInfo: 'Vê apenas o gênero',
    playersInfo: 'Veem nome, plataforma e descrição',
  },
  {
    id: 'animals',
    title: 'Animais',
    description: 'Identifique o animal pela descrição',
    icon: <MdPets className="w-12 h-12" />,
    impostorInfo: 'Vê apenas a característica',
    playersInfo: 'Veem nome e tipo do animal',
  },
  {
    id: 'words',
    title: 'Palavras',
    description: 'Descubra a palavra secreta',
    icon: <MdSpaceBar className="w-12 h-12" />,
    impostorInfo: 'Sabe que é o impostor',
    playersInfo: 'Veem a palavra',
  },
  {
    id: 'professions',
    title: 'Profissões',
    description: 'Adivinhe a profissão pelos detalhes',
    icon: <MdWork className="w-12 h-12" />,
    impostorInfo: 'Vê apenas o ambiente de trabalho',
    playersInfo: 'Veem profissão e resumo',
  },
  {
    id: 'questions',
    title: 'Perguntas',
    description: 'Responda perguntas similares',
    icon: <MdQuestionAnswer className="w-12 h-12" />,
    impostorInfo: 'Pergunta similar à dos demais',
    playersInfo: 'Recebem perguntas específicas',
  },
];

export default function GameModeSelection() {
  const { gameState, setGameMode, startGame } = useGame();
  const [, setLocation] = useLocation();

  const handleSelectMode = (mode: GameMode) => {
    setGameMode(mode);
    startGame();
    window.scrollTo(0, 0);
    setLocation('/gameplay');
  };

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCancel = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Escolha o Modo</h1>
            <p className="text-gray-600 mt-2">
              {gameState.players.length} jogadores • {gameState.impostorCount} impostor{gameState.impostorCount > 1 ? 'es' : ''}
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

      {/* Game Modes Grid */}
      <div className="container flex-1 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameModes.map((mode, index) => (
            <Card
              key={mode.id}
              className="p-6 shadow-sm border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => handleSelectMode(mode.id)}
            >
              <div className="flex flex-col h-full">
                {/* Icon */}
                <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                  {mode.icon}
                </div>

                {/* Title and Description */}
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{mode.title}</h2>
                <p className="text-gray-600 text-sm mb-6 flex-1">{mode.description}</p>

                {/* Info Boxes */}
                <div className="space-y-3 mb-6 border-t border-gray-200 pt-4">
                  <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                    <p className="text-xs font-semibold text-red-700 uppercase tracking-wide mb-1">
                      Impostor
                    </p>
                    <p className="text-sm text-red-600">{mode.impostorInfo}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1">
                      Demais Jogadores
                    </p>
                    <p className="text-sm text-green-600">{mode.playersInfo}</p>
                  </div>
                </div>

                {/* Button */}
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 shadow-md hover:shadow-lg transition-all group-hover:translate-y-0">
                  <FiPlay className="w-4 h-4 mr-2" />
                  Iniciar Jogo
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
