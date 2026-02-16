"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Calendar, MapPin, Edit2, Save, X, Award, Clock, Users, GraduationCap, Star, TrendingUp, Activity, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { TypeTreinadorApiResponse } from "@/types/treinador";
import { getTreinadorByUserId, updateTreinador, updateUsuario, updateTelefone } from "@/services/treinador";
import { toast } from "react-hot-toast";

export default function PerfilTreinadorPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [treinador, setTreinador] = useState<TypeTreinadorApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<Partial<TypeTreinadorApiResponse>>({});
  const [editedUser, setEditedUser] = useState<{
    primeiro_nome?: string;
    ultimo_nome?: string;
    email?: string;
    senha?: string;
    foto_perfil?: string;
    bi?: string;
  }>({});
  const [editedTelefone, setEditedTelefone] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    const fetchTreinador = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          throw new Error('User not found');
        }
        const user = JSON.parse(userStr);
        const treinadorData = await getTreinadorByUserId(user.id);
        setTreinador(treinadorData);
        setEditedData(treinadorData || {});
        setEditedUser(treinadorData?.usuario || {});
        setEditedTelefone(treinadorData?.usuario.Telefones[0]?.telefone || '');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch trainer data');
      } finally {
        setLoading(false);
      }
    };

    fetchTreinador();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!treinador) return;

    try {
      // Update trainer data
      const updatedTreinador = await updateTreinador(treinador.id, {
        especialidade: editedData.especialidade,
        biografia: editedData.biografia,
        salario: editedData.salario,
        data_nascimento: editedData.data_nascimento,
      });

      // Update user data
      const updatedUser = await updateUsuario(treinador.usuarioId, {
        primeiro_nome: editedUser.primeiro_nome,
        ultimo_nome: editedUser.ultimo_nome,
        email: editedUser.email,
        senha: editedUser.senha,
        foto_perfil: editedUser.foto_perfil,
        bi: editedUser.bi,
      });

      // Update phone if changed
      if (editedTelefone !== treinador.usuario.Telefones[0]?.telefone) {
        await updateTelefone(treinador.usuario.Telefones[0]?.id || 0, editedTelefone);
      }

      // Refresh data
      const refreshedTreinador = await getTreinadorByUserId(treinador.usuarioId);
      setTreinador(refreshedTreinador);
      setEditedData(refreshedTreinador || {});
      setEditedUser(refreshedTreinador?.usuario || {});
      setEditedTelefone(refreshedTreinador?.usuario.Telefones[0]?.telefone || '');

      toast.success('Perfil atualizado com sucesso!');
      setIsEditing(false);
    } catch (err) {
      toast.error('Erro ao atualizar perfil');
      console.error(err);
    }
  };

  const handleCancel = () => {
    if (treinador) {
      setEditedData(treinador);
      setEditedUser(treinador.usuario);
      setEditedTelefone(treinador.usuario.Telefones[0]?.telefone || '');
    }
    setIsEditing(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload image');
      }

      const { url } = await response.json();
      setEditedUser(prev => ({ ...prev, foto_perfil: url }));
      toast.success('Imagem atualizada com sucesso!');
    } catch (err) {
      toast.error('Erro ao fazer upload da imagem');
      console.error(err);
    } finally {
      setUploadingImage(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !treinador) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600 text-center">
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p>{error || 'Trainer not found'}</p>
        </div>
      </div>
    );
  }

  const fullName = `${editedUser.primeiro_nome || treinador.usuario.primeiro_nome} ${editedUser.ultimo_nome || treinador.usuario.ultimo_nome}`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Profile Header with Gradient Background */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 p-8 shadow-xl"
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
        <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="relative group">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
              <img
                src={editedUser.foto_perfil || treinador.usuario.foto_perfil}
                alt={fullName}
                className="w-full h-full object-cover"
              />
            </div>
            {isEditing && (
              <label className="absolute bottom-2 right-2 p-3 bg-white text-blue-600 rounded-full shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-110 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                />
                {uploadingImage ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                ) : (
                  <Upload size={20} />
                )}
              </label>
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="space-y-4 w-full">
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={editedUser.primeiro_nome || ''}
                      onChange={(e) => setEditedUser(prev => ({ ...prev, primeiro_nome: e.target.value }))}
                      placeholder="Primeiro Nome"
                      className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                    />
                    <input
                      type="text"
                      value={editedUser.ultimo_nome || ''}
                      onChange={(e) => setEditedUser(prev => ({ ...prev, ultimo_nome: e.target.value }))}
                      placeholder="Último Nome"
                      className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                    />
                  </div>
                ) : (
                  <h1 className="text-3xl font-bold text-white mb-2">{fullName}</h1>
                )}
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.especialidade || ''}
                    onChange={(e) => setEditedData(prev => ({ ...prev, especialidade: e.target.value }))}
                    placeholder="Especialidade"
                    className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  />
                ) : (
                  <p className="text-blue-100">{treinador.especialidade}</p>
                )}
              </div>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-blue-600 bg-white rounded-full hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Edit2 size={18} />
                  Editar Perfil
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Save size={18} />
                    Salvar
                  </button>
                  <button
                    onClick={handleCancel}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-red-600 rounded-full hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <X size={18} />
                    Cancelar
                  </button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-blue-100">
                <Mail size={20} className="text-blue-200" />
                {isEditing ? (
                  <input
                    type="email"
                    value={editedUser.email || ''}
                    onChange={(e) => setEditedUser(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Email"
                    className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  />
                ) : (
                  <span>{treinador.usuario.email}</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-blue-100">
                <Phone size={20} className="text-blue-200" />
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedTelefone}
                    onChange={(e) => setEditedTelefone(e.target.value)}
                    placeholder="Telefone"
                    className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  />
                ) : (
                  <span>{treinador.usuario.Telefones[0]?.telefone || 'N/A'}</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-blue-100">
                <Calendar size={20} className="text-blue-200" />
                {isEditing ? (
                  <input
                    type="date"
                    value={editedData.data_nascimento || ''}
                    onChange={(e) => setEditedData(prev => ({ ...prev, data_nascimento: e.target.value }))}
                    className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  />
                ) : (
                  <span>{new Date(treinador.data_nascimento).toLocaleDateString('pt-BR')}</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-blue-100">
                <MapPin size={20} className="text-blue-200" />
                {isEditing ? (
                  <input
                    type="text"
                    value={editedUser.bi || ''}
                    onChange={(e) => setEditedUser(prev => ({ ...prev, bi: e.target.value }))}
                    placeholder="BI"
                    className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  />
                ) : (
                  <span>BI: {treinador.usuario.bi}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Professional Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <GraduationCap className="text-blue-600" size={24} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Informações Profissionais</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Especialidade</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData.especialidade || ''}
                    onChange={(e) => setEditedData(prev => ({ ...prev, especialidade: e.target.value }))}
                    className="flex-1 px-4 py-2 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                ) : (
                  <span className="font-medium text-gray-900">{treinador.especialidade}</span>
                )}
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Certificação</span>
                <span className="font-medium text-gray-900">
                  <img src={treinador.certificacao_imagem_url} alt="Certificação" className="h-8" />
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Data de Contratação</span>
                <span className="font-medium text-gray-900">{new Date(treinador.criado_em).toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Salário</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={editedData.salario || ''}
                    onChange={(e) => setEditedData(prev => ({ ...prev, salario: Number(e.target.value) }))}
                    className="flex-1 px-4 py-2 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                ) : (
                  <span className="font-medium text-gray-900">{treinador.salario.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
                )}
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Award className="text-orange-600" size={24} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Biografia</h2>
            </div>
            {isEditing ? (
              <textarea
                value={editedData.biografia || ''}
                onChange={(e) => setEditedData(prev => ({ ...prev, biografia: e.target.value }))}
                placeholder="Digite sua biografia..."
                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all min-h-[150px] resize-y"
              />
            ) : (
              <p className="text-gray-600 leading-relaxed">
                {treinador.biografia}
              </p>
            )}
          </div>

          {/* Training Plans */}
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Activity className="text-blue-600" size={24} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Planos de Treino</h2>
            </div>
            <div className="space-y-4">
              {treinador.PlanoTreino.length > 0 ? (
                treinador.PlanoTreino.map((plano, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Users className="text-blue-600" size={20} />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{plano.nome}</h3>
                        <p className="text-sm text-gray-500">
                          Criado em: {new Date(plano.criado_em).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">Nenhum plano de treino encontrado</p>
              )}
            </div>
          </div>
        </div>

        {/* Status Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="text-purple-600" size={24} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Status</h2>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Estado</span>
                <span className="font-medium text-gray-900">{treinador.usuario.estadoAtivo.descricao}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Gênero</span>
                <span className="font-medium text-gray-900">{treinador.usuario.genero.descricao}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Último Login</span>
                <span className="font-medium text-gray-900">
                  {treinador.ultimo_login ? new Date(treinador.ultimo_login).toLocaleDateString('pt-BR') : 'Nunca'}
                </span>
              </div>
              {isEditing && (
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Nova Senha</span>
                  <input
                    type="password"
                    value={editedUser.senha || ''}
                    onChange={(e) => setEditedUser(prev => ({ ...prev, senha: e.target.value }))}
                    placeholder="Deixe em branco para manter a atual"
                    className="flex-1 px-4 py-2 rounded-lg bg-white border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
