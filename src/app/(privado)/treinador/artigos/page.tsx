"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  FileText,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Download,
  BookOpen,
  User,
  Calendar,
  Bookmark,
} from "lucide-react";
import {
  ArtigosNutricaoApiResponde,
  Estadoativo,
} from "@/app/api/api-response-type";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { USUARIO_LOGADO_ID } from "@/util/constants";

export default function ArtigoPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState("criado_em");
  const [sortDirection, setSortDirection] = useState("desc");
  const [articles, setArticles] = useState<ArtigosNutricaoApiResponde[]>([]);
  const [selectedArticle, setSelectedArticle] =
    useState<ArtigosNutricaoApiResponde | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalNovoOpen, setModalNovoOpen] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novoConteudo, setNovoConteudo] = useState("");
  const [publicando, setPublicando] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setUserId(user.id);
    }
  }, []);

  // TODO: Implement API call to fetch articles
  useEffect(() => {
    const fetchArticles = async () => {
      const response = await fetch("/api/artigos");
      const data = await response.json();
      setArticles(data);
    };
    fetchArticles();
  }, []);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getStatusColor = (estado: Estadoativo) => {
    switch (estado.valor) {
      case 1:
        return "bg-green-100 text-green-800";
      case 0:
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (estado: Estadoativo) => {
    return estado.descricao;
  };

  // Filtro de busca por título ou autor
  const filteredArticles = articles.filter((article) => {
    const search = searchQuery.toLowerCase();
    const titulo = article.titulo.toLowerCase();
    const autor =
      `${article.autor_usuario.primeiro_nome} ${article.autor_usuario.ultimo_nome}`.toLowerCase();
    return titulo.includes(search) || autor.includes(search);
  });

  // Função para deletar artigo com toast de confirmação
  const handleDeleteArticle = (articleId: number) => {
    toast.dismiss();
    toast(
      (t) => (
        <span>
          Tem certeza que deseja deletar este artigo?
          <div className="mt-2 flex justify-end gap-2">
            <button
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  const res = await fetch("/api/artigos", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: articleId }),
                  });

                  const apiData = await res.json();

                  if (apiData.error) {
                    toast.error(apiData.error);
                    return;
                  }

                  setArticles((prev) => prev.filter((a) => a.id !== articleId));
                  toast.success("Artigo deletado com sucesso");
                } catch (err) {
                  toast.error("Erro ao deletar artigo");
                }
              }}
              className="px-3 py-1 bg-red-600 text-white rounded"
            >
              Sim
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded"
            >
              Não
            </button>
          </div>
        </span>
      ),
      { duration: 5000 }
    );
  };

  const handleNovoArtigo = async () => {
    setPublicando(true);
    try {
      const res = await fetch("/api/artigos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: novoTitulo,
          conteudo: novoConteudo,
          usuarioId: userId,
          estadoAtivoId: 1, // Ativo por padrão
        }),
      });

      const apiData = await res.json();

      if (apiData.error) {
        toast.error(apiData.error);
        return;
      }

      setArticles((prev) => [apiData, ...prev]);
      setModalNovoOpen(false);
      setNovoTitulo("");
      setNovoConteudo("");
      toast.success("Artigo publicado com sucesso!");
    } catch (err) {
      toast.error("Erro ao publicar artigo");
    } finally {
      setPublicando(false);
    }
  };

  return (
    <div className="space-y-6 p-10">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Artigos de Nutrição
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os artigos de nutrição do ginásio
          </p>
        </div>
        <button
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          onClick={() => setModalNovoOpen(true)}
        >
          <Plus className="h-5 w-5 mr-2" />
          Novo Artigo
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Buscar por título do artigos ou Autor..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-md transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <BookOpen size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {article.titulo}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User size={14} />
                      <span>{`${article.autor_usuario.primeiro_nome} ${article.autor_usuario.ultimo_nome}`}</span>
                    </div>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-full ${getStatusColor(
                    article.estado_ativo
                  )}`}
                >
                  <span className="text-sm font-medium">
                    {article.estado_ativo.descricao}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 line-clamp-3">{article.conteudo}</p>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Eye size={16} />
                    <span>{article.visualizacoes}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>
                    {new Date(article.criado_em).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedArticle(article);
                    setModalOpen(true);
                  }}
                  className="flex-1 inline-flex items-center border border-blue-600  justify-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <FileText size={16} />
                  Ver Detalhes
                </button>
                {userId === article.autor_usuario.id && (
                  <>
                    <button
                      onClick={() => handleDeleteArticle(article.id)}
                      className="inline-flex items-center justify-center border border-red-600  gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Article Details Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-xl p-0 overflow-hidden">
          {selectedArticle && (
            <div className="bg-white rounded-xl shadow-lg">
              <DialogHeader className="bg-blue-50 px-6 py-4 border-b border-blue-100">
                <DialogTitle className="text-lg font-bold text-blue-900">
                  {selectedArticle.titulo}
                </DialogTitle>
                <DialogDescription className="text-sm text-blue-700 mt-1">
                  Publicado em{" "}
                  <span className="font-medium">
                    {new Date(selectedArticle.criado_em).toLocaleString()}
                  </span>
                  <br />
                  Autor:{" "}
                  <span className="font-medium">
                    {selectedArticle.autor_usuario.primeiro_nome}{" "}
                    {selectedArticle.autor_usuario.ultimo_nome}
                  </span>
                </DialogDescription>
              </DialogHeader>
              <div className="px-6 py-5">
                <div className="text-gray-800 whitespace-pre-line text-base leading-relaxed mb-4">
                  {selectedArticle.conteudo}
                </div>
                <div className="flex flex-wrap gap-3 mt-4">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-blue-100 text-blue-700 text-xs font-medium">
                    <Eye className="h-4 w-4 mr-1" />
                    {selectedArticle.visualizacoes} visualizações
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                      selectedArticle.estado_ativo
                    )}`}
                  >
                    {selectedArticle.estado_ativo.descricao}
                  </span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal Novo Artigo */}
      <Dialog open={modalNovoOpen} onOpenChange={setModalNovoOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Publicar novo artigo</DialogTitle>
            <DialogDescription>
              Preencha os campos para publicar um novo artigo de nutrição.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNovoArtigo();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Título
              </label>
              <Input
                value={novoTitulo}
                onChange={(e) => setNovoTitulo(e.target.value)}
                placeholder="Título do artigo"
                required
                disabled={publicando}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Conteúdo
              </label>
              <Textarea
                value={novoConteudo}
                onChange={(e) => setNovoConteudo(e.target.value)}
                placeholder="Escreva o conteúdo do artigo..."
                rows={8}
                required
                disabled={publicando}
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200"
                onClick={() => setModalNovoOpen(false)}
                disabled={publicando}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 font-semibold"
                disabled={
                  publicando || !novoTitulo.trim() || !novoConteudo.trim()
                }
              >
                {publicando ? "Publicando..." : "Publicar"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
