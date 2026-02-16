"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Download,
  Eye,
  CircleMinus,
  PowerIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { NovoFuncionarioModal } from "@/components/modals/NovoFuncionarioModal";
import DetalhesTreinadorModal from "@/components/modals/DetalhesTreinadorModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlanosTreinosExercicios } from "@/app/api/api-response-type";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { uuidv7 } from "uuidv7";
import { _formatarPrecoComMoeda } from "@/util/formater";
import { defaultAvatarUserPhoto } from "@/util/constants";

export interface Trainer {
  id: number;
  usuario: {
    id: number;
    foto_perfil: string;
    primeiro_nome: string;
    ultimo_nome: string;
    email: string;
    bi: string;
    estadoAtivo: {
      id: number;
      descricao: string;
    };
    Telefones: {
      telefone: string;
    }[];
    genero: { descricao: string };
  };
  especialidade: string;
  biografia: string;
  certificacao_imagem_url: string;
  data_nascimento: string;
  salario: number;
  PlanoTreino: PlanoTreino[];
}

interface PlanoTreino {
  id: number;
  nome: string;
  descricao: string;
  capacidade_maxima_membro: number;
  vagas_disponiveis_membro: number;
  nivel_dificuldade: Niveldificuldade;
  total_calorias_gastas: number;
  foto_plano_treino: string;
  preco: number;
  data_inicio_plano_treino: string;
  data_conclusao_plano_treino: string;
  treinadorId: number;
  administradorId: number;
  estadoAtivoId: number;
  nivelDificuldadeId: number;
  criado_em: string;
  atualizado_em: string;
  PlanosTreinosExercicios: PlanosTreinosExercicios[];
}

interface Niveldificuldade {
  id: number;
  descricao: string;
}

export default function FuncionariosPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  // const [showFilters, setShowFilters] = useState(false);
  // const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [filteredTrainers, setFilteredTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    role: "",
    status: "",
    specialization: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [generos, setGeneros] = useState<any[]>([]);
  const [estadosAtivo, setEstadosAtivo] = useState<any[]>([]);

  useEffect(() => {
    fetchTrainers();
    fetchGeneros();
    fetchEstadosAtivo();
  }, [searchQuery, filters]);

  useEffect(() => {
    setFilteredTrainers(
      trainers.filter((trainer) => {
        const fullName =
          `${trainer.usuario.primeiro_nome} ${trainer.usuario.ultimo_nome}`.toLowerCase();
        const email = trainer.usuario.email.toLowerCase();
        const telefone = trainer.usuario.Telefones[0]?.telefone || "";
        const search = searchQuery.toLowerCase();
        const statusFilter = filters.status
          ? trainer.usuario.estadoAtivo?.descricao === filters.status
          : true;
        const generoFilter = filters.specialization
          ? trainer.usuario.genero?.descricao === filters.specialization
          : true;
        return (
          (fullName.includes(search) ||
            email.includes(search) ||
            telefone.includes(search)) &&
          statusFilter &&
          generoFilter
        );
      })
    );
  }, [searchQuery, trainers, filters]);

  const fetchTrainers = async () => {
    try {
      setLoading(true);

      const response = await fetch(`/api/usuarios/treinador`);
      if (!response.ok) throw new Error("Failed to fetch trainers");
      const data = await response.json();
      setTrainers(data);
      toast.dismiss();
    } catch (error) {
      toast.dismiss();
      console.error("Error fetching trainers:", error);
      toast.error("Erro ao carregar funcionários");
    } finally {
      setLoading(false);
    }
  };

  const fetchGeneros = async () => {
    try {
      const response = await fetch("/api/generos");
      if (!response.ok) throw new Error("Erro ao buscar generos");
      const data = await response.json();
      setGeneros(data);
      toast.dismiss();
    } catch (error) {
      toast.dismiss();
      console.error("Erro ao buscar generos:", error);
      toast.error("Erro ao buscar gêneros");
    }
  };

  const fetchEstadosAtivo = async () => {
    try {
      const response = await fetch("/api/estados-ativos");
      if (!response.ok) throw new Error("Erro ao buscar estados ativos");
      const data = await response.json();
      setEstadosAtivo(data);
      toast.dismiss();
    } catch (error) {
      toast.dismiss();
      console.error("Erro ao buscar estados ativos:", error);
      toast.error("Erro ao buscar estados ativos");
    }
  };

  const handleShowDetails = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setShowDetailsModal(true);
  };

  const handleDownloadFicha = async (trainer: Trainer) => {
    try {
      // Create new PDF document
      const doc = new jsPDF();

      // Add header with logo or title
      doc.setFontSize(24);
      doc.setTextColor(41, 128, 185); // Blue color
      doc.text("Ficha do Treinador", 105, 20, { align: "center" });

      // Add photo if available
      if (trainer.usuario.foto_perfil) {
        try {
          const img = new Image();
          img.src =
            trainer.usuario.foto_perfil || defaultAvatarUserPhoto;
          await new Promise((resolve) => {
            img.onload = () => {
              const imgWidth = 40;
              const imgHeight = 40;
              doc.addImage(img, "JPEG", 14, 30, imgWidth, imgHeight);
              resolve(null);
            };
            img.onerror = () => resolve(null);
          });
        } catch (error) {
          console.error("Erro ao carregar imagem:", error);
        }
      }

      // Personal Information Section
      doc.setFontSize(16);
      doc.setTextColor(41, 128, 185);
      doc.text("Informações Pessoais", 14, 85);

      // Add personal information
      doc.setFontSize(11);
      doc.setTextColor(60, 60, 60);
      const personalInfo = [
        [
          "Nome Completo:",
          `${trainer.usuario.primeiro_nome} ${trainer.usuario.ultimo_nome}`,
        ],
        ["Email:", trainer.usuario.email],
        ["BI:", trainer.usuario.bi],
        [
          "Data de Nascimento:",
          new Date(trainer.data_nascimento).toLocaleDateString("pt-BR"),
        ],
        ["Gênero:", trainer.usuario.genero?.descricao || "N/A"],
        ["Telefone:", trainer.usuario.Telefones[0]?.telefone || "N/A"],
        ["Status:", trainer.usuario.estadoAtivo?.descricao],
      ];

      let currentY = 95;
      personalInfo.forEach(([label, value], index) => {
        // Check if we need a new page
        if (currentY > doc.internal.pageSize.height - 40) {
          doc.addPage();
          currentY = 20;
        }

        doc.setFont("helvetica", "bold");
        doc.text(label, 14, currentY);
        doc.setFont("helvetica", "normal");
        doc.text(value, 60, currentY);
        currentY += 8;
      });

      // Professional Information Section
      doc.setFontSize(16);
      doc.setTextColor(41, 128, 185);
      // Check if we need a new page
      if (currentY > doc.internal.pageSize.height - 60) {
        doc.addPage();
        currentY = 20;
      }
      doc.text("Informações Profissionais", 14, currentY);
      currentY += 10;

      // Add professional information
      doc.setFontSize(11);
      doc.setTextColor(60, 60, 60);
      const professionalInfo = [
        ["Especialidade:", trainer.especialidade],
        [
          "Salário:",
          `${_formatarPrecoComMoeda({
            value: trainer.salario,
            simbol: "Kz",
            setCurrencyOnRight: true,
          })}`,
        ],
        ["Certificação:", trainer.certificacao_imagem_url ? "Sim" : "Não"],
      ];

      professionalInfo.forEach(([label, value], index) => {
        // Check if we need a new page
        if (currentY > doc.internal.pageSize.height - 40) {
          doc.addPage();
          currentY = 20;
        }

        doc.setFont("helvetica", "bold");
        doc.text(label, 14, currentY);
        doc.setFont("helvetica", "normal");
        doc.text(value, 60, currentY);
        currentY += 8;
      });

      // Add certification image if available
      if (trainer.certificacao_imagem_url) {
        try {
          const img = new Image();
          img.src = trainer.certificacao_imagem_url;
          await new Promise((resolve) => {
            img.onload = () => {
              // Check if we need a new page for the image
              if (currentY > doc.internal.pageSize.height - 100) {
                doc.addPage();
                currentY = 20;
              }

              // Add a title for the certification
              doc.setFontSize(12);
              doc.setTextColor(41, 128, 185);
              doc.text("Imagem do Certificado:", 14, currentY);
              currentY += 10;

              // Add the image
              const imgWidth = 100;
              const imgHeight = (img.height * imgWidth) / img.width;

              // Check if image will fit on current page
              if (currentY + imgHeight > doc.internal.pageSize.height - 40) {
                doc.addPage();
                currentY = 20;
              }

              doc.addImage(img, "JPEG", 14, currentY, imgWidth, imgHeight);
              currentY += imgHeight + 10;
              resolve(null);
            };
            img.onerror = () => resolve(null);
          });
        } catch (error) {
          console.error("Erro ao carregar imagem do certificado:", error);
        }
      }

      // Biography Section
      if (trainer.biografia) {
        // Check if we need a new page
        if (currentY > doc.internal.pageSize.height - 60) {
          doc.addPage();
          currentY = 20;
        }

        doc.setFontSize(16);
        doc.setTextColor(41, 128, 185);
        doc.text("Biografia", 14, currentY);
        currentY += 10;

        doc.setFontSize(11);
        doc.setTextColor(60, 60, 60);
        const splitText = doc.splitTextToSize(trainer.biografia, 180);

        // Handle biography text that might span multiple pages
        for (let i = 0; i < splitText.length; i++) {
          // Check if we need a new page
          if (currentY > doc.internal.pageSize.height - 40) {
            doc.addPage();
            currentY = 20;
          }

          doc.text(splitText[i], 14, currentY);
          currentY += 6;
        }
      }

      // Training Plans Section
      if (trainer.PlanoTreino && trainer.PlanoTreino.length > 0) {
        // Always start training plans on a new page
        doc.addPage();

        doc.setFontSize(16);
        doc.setTextColor(41, 128, 185);
        doc.text("Planos de Treino", 14, 20);

        const planosData = trainer.PlanoTreino.map((plano) => [
          plano.nome,
          plano.descricao,
          `${plano.vagas_disponiveis_membro}/${plano.capacidade_maxima_membro}`,
          plano.nivel_dificuldade.descricao,
          `${_formatarPrecoComMoeda({
            value: plano.preco,
            simbol: "Kz",
            setCurrencyOnRight: true,
          })}`,
          new Date(plano.data_inicio_plano_treino).toLocaleDateString("pt-BR"),
          new Date(plano.data_conclusao_plano_treino).toLocaleDateString(
            "pt-BR"
          ),
        ]);

        autoTable(doc, {
          head: [
            [
              "Nome",
              "Descrição",
              "Vagas",
              "Nível",
              "Preço",
              "Início",
              "Término",
            ],
          ],
          body: planosData,
          startY: 30,
          theme: "grid",
          headStyles: {
            fillColor: [41, 128, 185],
            textColor: 255,
            fontSize: 10,
            fontStyle: "bold",
          },
          styles: {
            fontSize: 9,
            cellPadding: 3,
          },
          alternateRowStyles: {
            fillColor: [245, 245, 245],
          },
          didDrawPage: function (data) {
            // Add footer to each page
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(
              `Gerado em: ${new Date().toLocaleDateString("pt-BR")} - Página ${
                data.pageNumber
              } de ${doc.getNumberOfPages()}`,
              doc.internal.pageSize.width / 2,
              doc.internal.pageSize.height - 10,
              { align: "center" }
            );
          },
        });
      }

      // Save the PDF
      const uuid = uuidv7();
      doc.save(
        `ficha-treinador-${trainer.usuario.primeiro_nome}.${
          trainer.usuario.ultimo_nome
        }-${uuid.slice(9, 17)}.pdf`
      );
      toast.success("Ficha do treinador gerada com sucesso");
    } catch (error) {
      console.error("Erro ao gerar ficha:", error);
      toast.error("Erro ao gerar ficha do treinador");
    }
  };

  const handleDeactivate = async (trainerId: number) => {
    toast.dismiss();
    const confirmed = await new Promise<boolean>((resolve) => {
      toast(
        (t) => (
          <span>
            Tem certeza que deseja desativar este treinador?
            <div className="mt-2 flex justify-end gap-2">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(true);
                }}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Sim
              </button>
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
                className="px-3 py-1 bg-gray-200 text-gray-700 rounded"
              >
                Não
              </button>
            </div>
          </span>
        ),
        { duration: 5000 }
      );
    });
    if (!confirmed) return;

    // if (!confirm("Tem certeza que deseja desativar este treinador?")) return;

    try {
      const res = await fetch(`/api/usuarios/estado-ativo/${trainerId}`);

      const apiData = await res.json();

      if (apiData.error) {
        toast.error(apiData.error);
        return;
      }

      toast.success("Treinador desativado com sucesso");
      fetchTrainers();

      if (!res.ok) throw new Error("Erro ao buscar estado atual do treinador");
      // Você pode usar o resultado se necessário, por exemplo:
      // const estadoAtual = await res.json();
    } catch (error) {
      toast.error("Erro ao buscar estado atual do treinador");
      return;
    }
  };

  const handleExportPdf = async () => {
    try {
      // Create new PDF document
      const doc = new jsPDF();

      // Add header
      doc.setFontSize(20);
      doc.setTextColor(41, 128, 185); // Blue color
      doc.text("Lista de Funcionários", 14, 20);

      // Add subtitle with date
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text(`Gerado em: ${new Date().toLocaleDateString("pt-BR")}`, 14, 30);

      // Add summary
      doc.setFontSize(11);
      doc.text(`Total de funcionários: ${filteredTrainers.length}`, 14, 40);

      // Prepare table data
      const tableData = filteredTrainers.map((trainer) => [
        `${trainer.usuario.primeiro_nome} ${trainer.usuario.ultimo_nome}`,
        trainer.usuario.email,
        trainer.usuario.Telefones[0]?.telefone || "N/A",
        trainer.especialidade,
        trainer.usuario.estadoAtivo?.descricao,
      ]);

      // Add table
      autoTable(doc, {
        head: [["Nome", "Email", "Telefone", "Especialidade", "Status"]],
        body: tableData,
        startY: 50,
        theme: "grid",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontSize: 12,
          fontStyle: "bold",
        },
        styles: {
          fontSize: 10,
          cellPadding: 5,
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: 50 },
      });

      // Add footer
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(
          `Página ${i} de ${pageCount}`,
          doc.internal.pageSize.width / 2,
          doc.internal.pageSize.height - 10,
          { align: "center" }
        );
      }

      const uuid = uuidv7();
      // Save the PDF
      doc.save(`lista-de-treinadores-${uuid.slice(9, 17)}.pdf`);
      toast.success("PDF exportado com sucesso");
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      toast.error("Erro ao exportar PDF");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Funcionários</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie a equipe do seu ginásio
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExportPdf}
            className="inline-flex items-center px-4 py-2 border border-sky-300 rounded-lg shadow-sm text-sm font-medium text-sky-700 bg-white hover:bg-sky-50"
          >
            <Download className="h-5 w-5 mr-2" />
            Exportar PDF
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Novo Funcionário
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Buscar funcionários..."
                />
              </div>
            </div>
            <select
              className="block w-full sm:w-auto pl-3 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
            >
              <option value="">Status</option>
              {estadosAtivo.map((estado) => (
                <option key={estado.id} value={estado.descricao}>
                  {estado.descricao}
                </option>
              ))}
            </select>
            <select
              className="block w-full sm:w-auto pl-3 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
              value={filters.specialization}
              onChange={(e) =>
                setFilters({ ...filters, specialization: e.target.value })
              }
            >
              <option value="">Gênero</option>
              {generos.map((genero) => (
                <option key={genero.id} value={genero.descricao}>
                  {genero.descricao}
                </option>
              ))}
            </select>
          </div>

          {/* Expanded Filters - pode adicionar mais filtros aqui se necessário */}
        </div>
      </div>

      {/* Employees List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Especialidade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center">
                    Carregando...
                  </TableCell>
                </TableRow>
              ) : filteredTrainers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center">
                    Nenhum funcionário encontrado
                  </TableCell>
                </TableRow>
              ) : (
                filteredTrainers.map((trainer) => (
                  <TableRow key={trainer.id}>
                    <TableCell>
                      {trainer.usuario.primeiro_nome}{" "}
                      {trainer.usuario.ultimo_nome}
                    </TableCell>
                    <TableCell>{trainer.usuario.email}</TableCell>
                    <TableCell>
                      {trainer.usuario.Telefones[0]?.telefone || "N/A"}
                    </TableCell>
                    <TableCell>{trainer.especialidade}</TableCell>
                    <TableCell>
                      <span
                        data-ativo={
                          trainer.usuario.estadoAtivo.descricao === "Ativo"
                        }
                        className="text-sm p-1 rounded-2xl bg-red-200 data-[ativo=true]:bg-green-200 "
                      >
                        {trainer.usuario.estadoAtivo.descricao}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end space-x-2 *:cursor-pointer *:flex *:items-center *:gap-x-1">
                        <button
                          onClick={() => handleShowDetails(trainer)}
                          className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg "
                          title="Ver mais"
                        >
                          <Eye className="h-5 w-5 inline" /> Ver mais
                        </button>
                        <button
                          onClick={() => handleDownloadFicha(trainer)}
                          className="text-yellow-500 hover:bg-yellow-100 p-2 rounded-lg "
                          title="Baixar ficha"
                        >
                          <Download className="h-5 w-5 inline" /> Ficha
                        </button>
                        <button
                          onClick={() => handleDeactivate(trainer.usuario.id)}
                          className=" *:p-2 *:rounded-lg "
                          title="Desativar"
                        >
                          {trainer.usuario.estadoAtivo.descricao === "Ativo" ? (
                            <span className="text-red-500 hover:bg-red-100">
                              <CircleMinus className="h-5 w-5 inline" />{" "}
                              Desativar
                            </span>
                          ) : (
                            <span className="text-green-500 hover:bg-green-100">
                              <PowerIcon className="h-5 w-5 inline" /> Reativar.
                            </span>
                          )}
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          {showDetailsModal && selectedTrainer && (
            <DetalhesTreinadorModal
              open={showDetailsModal}
              onClose={() => setShowDetailsModal(false)}
              trainer={selectedTrainer}
            />
          )}
        </div>
      </div>

      <NovoFuncionarioModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
