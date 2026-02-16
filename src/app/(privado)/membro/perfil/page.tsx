"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, Calendar, MapPin, Edit2, Save, X, Activity, Target, Award, Clock, Heart, Scale, Ruler } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { TypeLocalStorage } from "@/types/local-storage";
import { defaultAvatarUserPhoto } from "@/util/constants";

interface Membro {
  id: number;
  data_nascimento: string;
  altura: number;
  peso: number;
  condicoes_saude: string | null;
  objetivos_fitness: string | null;
  nome_contato_emergencia: string | null;
  telefone_contato_emergencia: string | null;
  data_inicio: string;
  data_fim: string | null;
  ProgressoMembros: {
    id: number;
    data: string;
    peso: number;
    gordura_corporal: number;
    massa_muscular: number;
    imc: number;
    observacoes: string | null;
  }[];
}

interface UserData {
  id: number;
  foto_perfil: string;
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  senha: string;
  bi: string;
  criado_em: string;
  atualizado_em: string;
  tipoUsuarioId: number;
  generoId: number;
  estadoAtivoId: number;
  Telefones: Telefone[];
  estadoAtivo: EstadoAtivo;
  genero: Genero;
  tipo_usuario: Genero;
  LogAtividades: LogAtividade[];
  joinDate: string;
  lastLogin: string;
  recentActivity: RecentActivity[];
  Membro?: Membro;
}

interface RecentActivity {
  action: string;
  details: string;
  timestamp: string;
}

interface LogAtividade {
  tipo_acao: string;
  detalhe_acao: string;
  criado_em: string;
}

interface Genero {
  id: number;
  descricao: string;
  criado_em: string;
  atualizado_em: string;
}

interface EstadoAtivo {
  id: number;
  descricao: string;
  valor: number;
  criado_em: string;
  atualizado_em: string;
}

interface Telefone {
  id: number;
  telefone: string;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
}

export default function PerfilPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [editedData, setEditedData] = useState<UserData | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userStr = localStorage.getItem('user') 
        
        if (!userStr) {
          toast.error('Usuário não encontrado');
          return;
        }

        const user: TypeLocalStorage = JSON.parse(userStr);
        const response = await fetch(`/api/usuarios/${user.id}`);
        const data = await response.json();

        if (data.error) {
          toast.error('Falha ao buscar dados do usuário');
          return
        }

        setUserData(data);
        setEditedData(data);
      } catch (error) {
        console.error('Erro ao buscar dados do usuário:', error);
        toast.error('Erro ao carregar dados do perfil');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      if (!editedData) return;

      const response = await fetch(`/api/usuarios/${editedData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editedData),
      });

      if (!response.ok) {
        throw new Error('Falha ao atualizar perfil');
      }

      const updatedData = await response.json();
      setUserData(updatedData);
      setEditedData(updatedData);
      setIsEditing(false);
      toast.success('Perfil atualizado com sucesso');
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      toast.error('Erro ao atualizar perfil');
    }
  };

  const handleCancel = () => {
    setEditedData(userData);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!userData || !editedData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">Nenhum dado encontrado</p>
      </div>
    );
  }

  const latestProgress = editedData.Membro?.ProgressoMembros?.[0];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl p-6 shadow-sm"
      >
        <div className="flex items-start gap-6">
          <div className="relative">
            <img
              src={editedData.foto_perfil || defaultAvatarUserPhoto}
              alt={`${editedData.primeiro_nome} ${editedData.ultimo_nome}`}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors">
                <Edit2 size={16} />
              </button>
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {`${editedData.primeiro_nome} ${editedData.ultimo_nome}`}
              </h1>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Edit2 size={16} />
                  Editar Perfil
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save size={16} />
                    Salvar
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={16} />
                    Cancelar
                  </button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail size={20} />
                <span>{editedData.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone size={20} />
                <span>{editedData.Telefones[0]?.telefone || 'Não informado'}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar size={20} />
                <span>{editedData.Membro?.data_nascimento ? new Date(editedData.Membro.data_nascimento).toLocaleDateString('pt-BR') : 'Não informado'}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin size={20} />
                <span>BI: {editedData.bi || 'Não informado'}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Member Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Physical Stats */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Scale className="text-blue-600" size={24} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Estatísticas Físicas</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Altura</span>
              <span className="font-medium">{editedData.Membro?.altura || 'N/A'} cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Peso Atual</span>
              <span className="font-medium">{latestProgress?.peso || editedData.Membro?.peso || 'N/A'} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">IMC</span>
              <span className="font-medium">{latestProgress?.imc || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Gordura Corporal</span>
              <span className="font-medium">{latestProgress?.gordura_corporal || 'N/A'}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Massa Muscular</span>
              <span className="font-medium">{latestProgress?.massa_muscular || 'N/A'}%</span>
            </div>
          </div>
        </div>

        {/* Fitness Goals */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Target className="text-green-600" size={24} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Objetivos</h2>
          </div>
          <div className="space-y-3">
            {editedData.Membro?.objetivos_fitness ? (
              <p className="text-gray-600">{editedData.Membro.objetivos_fitness}</p>
            ) : (
              <p className="text-gray-500 italic">Nenhum objetivo definido</p>
            )}
          </div>
        </div>

        {/* Health Information */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Heart className="text-purple-600" size={24} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Informações de Saúde</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Condições de Saúde</span>
              <span className="font-medium">{editedData.Membro?.condicoes_saude || 'Nenhuma'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Contato de Emergência</span>
              <span className="font-medium">{editedData.Membro?.nome_contato_emergencia || 'Não informado'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Telefone de Emergência</span>
              <span className="font-medium">{editedData.Membro?.telefone_contato_emergencia || 'Não informado'}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress History */}
      {editedData.Membro?.ProgressoMembros && editedData.Membro.ProgressoMembros.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-white rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Activity className="text-orange-600" size={24} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Histórico de Progresso</h2>
          </div>
          <div className="space-y-4">
            {editedData.Membro.ProgressoMembros.map((progress, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Calendar className="text-orange-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {new Date(progress.data).toLocaleDateString('pt-BR')}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Peso: {progress.peso}kg | IMC: {progress.imc}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">
                    Gordura: {progress.gordura_corporal}%
                  </p>
                  <p className="text-sm text-gray-600">
                    Massa Muscular: {progress.massa_muscular}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
