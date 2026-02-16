"use client";

import { useEffect, useState } from "react";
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
          usuarioId: USUARIO_LOGADO_ID,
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
    <div className="space-y-6">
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

      {/* Articles Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  onClick={() => handleSort("titulo")}
                  className="cursor-pointer"
                >
                  <div className="flex items-center">
                    Título
                    {sortField === "titulo" && (
                      <span className="ml-1">
                        {sortDirection === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </div>
                </TableHead>
                <TableHead>Autor</TableHead>
                <TableHead
                  onClick={() => handleSort("criado_em")}
                  className="cursor-pointer"
                >
                  <div className="flex items-center">
                    Data
                    {sortField === "criado_em" && (
                      <span className="ml-1">
                        {sortDirection === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </div>
                </TableHead>
                <TableHead
                  onClick={() => handleSort("visualizacoes")}
                  className="cursor-pointer"
                >
                  <div className="flex items-center">
                    Visualizações
                    {sortField === "visualizacoes" && (
                      <span className="ml-1">
                        {sortDirection === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </div>
                </TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredArticles.map((article) => (
                <TableRow key={article.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {article.titulo}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">
                      {`${article.autor_usuario.primeiro_nome} ${article.autor_usuario.ultimo_nome}`}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">
                      {new Date(article.criado_em).toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm font-medium">
                      <Eye className="h-4 w-4 mr-1 text-blue-500" />
                      <span
                        className={
                          article.visualizacoes > 100
                            ? "text-green-600"
                            : article.visualizacoes > 0
                            ? "text-yellow-600"
                            : "text-gray-400"
                        }
                      >
                        {article.visualizacoes}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        className="text-gray-400 hover:text-gray-500"
                        onClick={() => {
                          setSelectedArticle(article);
                          setModalOpen(true);
                        }}
                        aria-label="Visualizar artigo"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      <button
                        className="text-gray-400 hover:text-gray-500"
                        onClick={() => handleDeleteArticle(article.id)}
                        aria-label="Deletar artigo"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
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
                disabled={publicando || !novoTitulo.trim() || !novoConteudo.trim()}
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
