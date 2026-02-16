"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  User,
  Mail,
  Phone,
  Lock,
  Shield,
  Clock,
  Camera,
  Save,
  Key,
  LogOut,
} from "lucide-react";
import { defaultAvatarUserPhoto, USUARIO_LOGADO_ID } from "@/util/constants";
import { SingleUser, RecentActivity } from "./type";
import { passwordSchema, type PasswordFormData } from "./schema";

interface FormData extends Partial<SingleUser> {
  telefone?: string;
  genero_id?: string;
}

export default function PerfilPage() {
  const [usuario, setUsuario] = useState<SingleUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    primeiro_nome: "",
    ultimo_nome: "",
    email: "",
    bi: "",
    telefone: "",
    genero_id: "",
  });
  const [passwordData, setPasswordData] = useState<PasswordFormData>({
    senha_atual: "",
    nova_senha: "",
    confirmar_senha: "",
  });
  const [passwordErrors, setPasswordErrors] = useState<Partial<Record<keyof PasswordFormData, string>>>({});
  const [generos, setGeneros] = useState<
    Array<{ id: number; descricao: string }>
  >([]);

  useEffect(() => {
    fetchUsuario();
  }, []);

  const fetchUsuario = async () => {
    try {
      const response = await fetch(`/api/usuarios/${USUARIO_LOGADO_ID}`);
      if (!response.ok) throw new Error("Erro ao buscar dados do usuário");
      const data = await response.json();
      setUsuario(data);
      setFormData({
        primeiro_nome: data.primeiro_nome,
        ultimo_nome: data.ultimo_nome,
        email: data.email,
        bi: data.bi,
        telefone: data.Telefones[0]?.telefone || "",
        genero_id: data.genero?.id.toString() || "",
      });
    } catch (error) {
      toast.error("Erro ao carregar dados do perfil");
    } finally {
      setLoading(false);
    }
  };

  const fetchGeneros = async () => {
    try {
      const response = await fetch("/api/generos");
      if (!response.ok) throw new Error("Erro ao buscar gêneros");
      const data = await response.json();
      setGeneros(data);
    } catch (error) {
      toast.error("Erro ao carregar gêneros");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/usuarios/${USUARIO_LOGADO_ID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          primeiro_nome: formData.primeiro_nome,
          ultimo_nome: formData.ultimo_nome,
          email: formData.email,
          bi: formData.bi,
          telefone: formData.telefone,
          genero_id: parseInt(formData.genero_id || "0"),
        }),
      });

      if (!response.ok) throw new Error("Erro ao atualizar perfil");

      toast.success("Perfil atualizado com sucesso");
      setEditando(false);
      fetchUsuario();
    } catch (error) {
      toast.error("Erro ao atualizar perfil");
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate password data
      const validationResult = passwordSchema.safeParse(passwordData);
      if (!validationResult.success) {
        const errors = validationResult.error.format();
        setPasswordErrors({
          senha_atual: errors.senha_atual?._errors[0],
          nova_senha: errors.nova_senha?._errors[0],
          confirmar_senha: errors.confirmar_senha?._errors[0],
        });
        return;
      }

      const response = await fetch(`/api/usuarios/${USUARIO_LOGADO_ID}/senha`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(passwordData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erro ao alterar senha");
      }

      toast.success("Senha alterada com sucesso");
      setPasswordData({
        senha_atual: "",
        nova_senha: "",
        confirmar_senha: "",
      });
      setPasswordErrors({});
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao alterar senha");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meu Perfil</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie suas informações pessoais e configurações
          </p>
        </div>
        <button
          onClick={editando ? handleSubmit : () => setEditando(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          {editando ? (
            <>
              <Save className="h-5 w-5 mr-2" />
              Salvar Alterações
            </>
          ) : (
            <>
              <User className="h-5 w-5 mr-2" />
              Editar Perfil
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Informações Pessoais
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Nome
                    </label>
                    <input
                      type="text"
                      value={formData.primeiro_nome}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          primeiro_nome: e.target.value,
                        })
                      }
                      disabled={!editando}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Sobrenome
                    </label>
                    <input
                      type="text"
                      value={formData.ultimo_nome}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          ultimo_nome: e.target.value,
                        })
                      }
                      disabled={!editando}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="mt-1 flex rounded-lg shadow-sm">
                    <div className="relative flex items-stretch flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        disabled={!editando}
                        className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Telefone
                  </label>
                  <div className="mt-1 flex rounded-lg shadow-sm">
                    <div className="relative flex items-stretch flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        maxLength={9}
                        value={formData.telefone}
                        required
                        onChange={(e) =>
                          setFormData({ ...formData, telefone: e.target.value })
                        }
                        disabled={!editando}
                        className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    B.I (Documento de Identificação)
                  </label>
                  <div className="mt-1 flex rounded-lg shadow-sm">
                    <div className="relative flex items-stretch flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        maxLength={14}
                        value={formData.bi}
                        onChange={(e) =>
                          setFormData({ ...formData, bi: e.target.value })
                        }
                        disabled={!editando}
                        className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Configurações de Segurança
              </h2>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Senha Atual
                  </label>
                  <div className="mt-1 flex rounded-lg shadow-sm">
                    <div className="relative flex items-stretch flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={passwordData.senha_atual}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            senha_atual: e.target.value,
                          })
                        }
                        className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  {passwordErrors.senha_atual && (
                    <p className="mt-1 text-sm text-red-600">
                      {passwordErrors.senha_atual}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Nova Senha
                  </label>
                  <div className="mt-1 flex rounded-lg shadow-sm">
                    <div className="relative flex items-stretch flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={passwordData.nova_senha}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            nova_senha: e.target.value,
                          })
                        }
                        className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  {passwordErrors.nova_senha && (
                    <p className="mt-1 text-sm text-red-600">
                      {passwordErrors.nova_senha}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Confirmar Nova Senha
                  </label>
                  <div className="mt-1 flex rounded-lg shadow-sm">
                    <div className="relative flex items-stretch flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="password"
                        value={passwordData.confirmar_senha}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            confirmar_senha: e.target.value,
                          })
                        }
                        className="block w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  {passwordErrors.confirmar_senha && (
                    <p className="mt-1 text-sm text-red-600">
                      {passwordErrors.confirmar_senha}
                    </p>
                  )}
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <Save className="h-5 w-5 mr-2" />
                    Alterar Senha
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Image */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <div className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={defaultAvatarUserPhoto}
                    alt="Profile"
                    className="h-32 w-32 rounded-full object-cover"
                  />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  {usuario?.primeiro_nome} {usuario?.ultimo_nome}
                </h3>
                <p className="text-sm text-gray-500">
                  {usuario?.genero?.descricao}
                </p>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Informações da Conta
              </h2>
              <div className="space-y-4">
                <div className="flex items-center text-sm text-gray-500">
                  <Shield className="h-5 w-5 mr-2 text-gray-400" />
                  <span>Membro desde {new Date(usuario!.criado_em).toLocaleString()}</span>
                </div>
         
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Atividades Recentes
              </h2>
              <div className="space-y-4">
                {usuario?.LogAtividades?.map(
                  (activity: RecentActivity, index: number) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <Clock className="h-4 w-4 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.tipo_acao}
                        </p>
                        <p className="text-sm text-gray-500">
                          {activity.detalhe_acao}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(activity.criado_em).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
