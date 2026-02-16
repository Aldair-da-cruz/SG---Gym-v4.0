"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { z } from "zod";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  Calendar,
  ChevronLeft,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { minYearAllowed } from "@/util/constants";

// Base schema without refine
const baseMemberSchema = z.object({
  firstName: z
    .string()
    .min(2, "Informe o primeiro nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  lastName: z
    .string()
    .min(2, "Informe o último nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  email: z.string().email("Email inválido"),
  phone: z
    .string()
    .regex(/^[0-9]*$/, "Só é permitido números")
    .length(9, "Você precisa ter nove (9) digitos no Nº de Telemóvel"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string(),
  birthDate: z
    .date()
    .max(
      minYearAllowed,
      "Só é permitido funcionario com a idade igual ou superior a 18"
    ),
  contactName: z
    .string()
    .min(2, "Informe o primeiro nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  contactPhone: z
    .string()
    .regex(/^[0-9]*$/, "Só é permitido números")
    .length(9, "Você precisa ter nove (9) digitos no Nº de Telemóvel"),
  height: z.string(),
  weight: z.string(),
  healthConditions: z.string().optional(),
  fitnessGoals: z.string().optional(),
});

// Full schema with password confirmation validation
const memberSchema = baseMemberSchema.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  }
);

type ModMemberFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  birthDate: string;
  height: string;
  weight: string;
  contactName?: string;
  contactPhone?: string;
  healthConditions?: string;
  fitnessGoals?: string;
};

type MemberFormData = z.infer<typeof memberSchema>;

export default function CriarContaMembroPage() {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Form data state
  const [formData, setFormData] = useState<ModMemberFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    birthDate: "",
    contactName: "",
    contactPhone: "",
    height: "",
    weight: "",
    healthConditions: "",
    fitnessGoals: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const nextStep = () => {
    // Validate step 1 fields
    if (currentStep === 1) {
      const step1Data = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        birthDate: new Date(formData.birthDate),
      };

      const step1Schema = baseMemberSchema
        .pick({
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          password: true,
          confirmPassword: true,
          birthDate: true,
        })
        .refine((data) => data.password === data.confirmPassword, {
          message: "As senhas não coincidem",
          path: ["confirmPassword"],
        });
      // Certifique-se de que birthDate é um Date antes da validação
      const validationResult = step1Schema.safeParse({
        ...step1Data,
        birthDate: formData.birthDate
          ? new Date(formData.birthDate)
          : undefined,
      });

      if (!validationResult.success) {
        const errors: Record<string, string> = {};

        validationResult.error.errors.forEach((err) => {
          if (err.path[0]) errors[err.path[0].toString()] = err.message;
        });
        console.log(errors);
        setFormErrors(errors);

        toast.error("Por favor, corrija os erros no formulário");
        return;
      }
    }

    setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // setLoading(true);
    setFormErrors({});

    try {
      // Validate all form data
      // Certifique-se de que birthDate é um Date antes da validação
      const validationResult = memberSchema.safeParse({
        ...formData,
        birthDate: formData.birthDate
          ? new Date(formData.birthDate)
          : undefined,
      });
      if (!validationResult.success) {
        const errors: Record<string, string> = {};
        validationResult.error.errors.forEach((err) => {
          if (err.path[0]) errors[err.path[0]] = err.message;
        });
        setFormErrors(errors);

        toast.error("Por favor, corrija os erros no formulário ");
        return;
      }

      // Here you would call your API to register the user
      // Mock API call
      // await new Promise((resolve) => setTimeout(resolve, 1500));
      const res = await fetch("/api/usuarios/membros", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData }),
      });

      const apiData = await res.json();

      if (apiData.error) {
        toast.error(apiData.error);
        return;
      }
      // After successful registration
      toast.success("Conta criada com sucesso!");
      setCurrentStep(3); // Success step
    } catch (error) {
      console.error("Erro ao criar conta:", error);
      toast.error("Erro ao criar sua conta. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 
                    ${
                      currentStep === step
                        ? "border-blue-600 bg-blue-600 text-white"
                        : currentStep > step
                        ? "border-green-500 bg-green-500 text-white"
                        : "border-gray-300 bg-white text-gray-500"
                    }`}
                >
                  {currentStep > step ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span>{step}</span>
                  )}
                </div>
                <div className="text-xs mt-2 font-medium text-gray-500">
                  {step === 1
                    ? "Informações Pessoais"
                    : step === 2
                    ? "Detalhes Fitness"
                    : "Concluído"}
                </div>
              </div>
            ))}
          </div>
          <div className="relative mt-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-1 bg-gray-200 rounded"></div>
            </div>
            <div
              className="absolute inset-0 flex items-center"
              style={{ width: `${(currentStep - 1) * 50}%` }}
            >
              <div className="h-1 bg-blue-600 rounded"></div>
            </div>
          </div>
        </div>

        <Card>
          {currentStep === 1 && (
            <CardContent className="pt-6">
              <CardHeader className="text-center mb-4">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="mt-4 text-2xl font-bold text-gray-900">
                  Informações Pessoais
                </CardTitle>
                <CardDescription>
                  Crie sua conta para começar sua jornada fitness
                </CardDescription>
              </CardHeader>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nome*</Label>
                    <Input
                      type="text"
                      name="firstName"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      placeholder="Seu nome"
                      aria-invalid={!!formErrors.firstName}
                    />
                    {formErrors.firstName && (
                      <p className="text-sm text-red-600">
                        {formErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Sobrenome*</Label>
                    <Input
                      type="text"
                      name="lastName"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Seu sobrenome"
                      aria-invalid={!!formErrors.lastName}
                    />
                    {formErrors.lastName && (
                      <p className="text-sm text-red-600">
                        {formErrors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email*</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="pl-10"
                      placeholder="seu@email.com"
                      aria-invalid={!!formErrors.email}
                    />
                  </div>
                  {formErrors.email && (
                    <p className="text-sm text-red-600">{formErrors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone*</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="pl-10"
                      placeholder="9XX XXX XXX"
                      maxLength={9}
                      aria-invalid={!!formErrors.phone}
                    />
                  </div>
                  {formErrors.phone && (
                    <p className="text-sm text-red-600">{formErrors.phone}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Senha*</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      id="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="pl-10 pr-10"
                      placeholder="********"
                      aria-invalid={!!formErrors.password}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {formErrors.password && (
                    <p className="text-sm text-red-600">
                      {formErrors.password}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Senha*</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      id="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="pl-10 pr-10"
                      placeholder="********"
                      aria-invalid={!!formErrors.confirmPassword}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {formErrors.confirmPassword && (
                    <p className="text-sm text-red-600">
                      {formErrors.confirmPassword}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate">Data de Nascimento</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="birthDate"
                      className="pl-10"
                      name="birthDate"
                      type="date"
                      value={formData.birthDate}
                      onChange={handleChange}
                      required
                      aria-invalid={!!formErrors.birthDate}
                    />
                  </div>
                  {formErrors.birthDate && (
                    <p className="text-sm text-red-600">
                      {formErrors.birthDate}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          )}

          {currentStep === 2 && (
            <CardContent className="pt-6">
              <CardHeader className="text-center mb-4">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserPlus className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="mt-4 text-2xl font-bold text-gray-900">
                  Detalhes Fitness
                </CardTitle>
                <CardDescription>
                  Forneça mais informações para personalizar sua experiência
                </CardDescription>
              </CardHeader>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">
                      Nome do Contato de Emergência
                    </Label>
                    <Input
                      type="text"
                      name="contactName"
                      id="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="Nome do contato"
                      aria-invalid={!!formErrors.contactName}
                    />
                    {formErrors.contactName && (
                      <p className="text-sm text-red-600">
                        {formErrors.contactName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">
                      Telefone do Contato de Emergência
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type="tel"
                        name="contactPhone"
                        id="contactPhone"
                        value={formData.contactPhone}
                        onChange={handleChange}
                        className="pl-10"
                        placeholder="9XX XXX XXX"
                        maxLength={9}
                        aria-invalid={!!formErrors.contactPhone}
                      />
                    </div>
                    {formErrors.contactPhone && (
                      <p className="text-sm text-red-600">
                        {formErrors.contactPhone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input
                      type="number"
                      name="height"
                      id="height"
                      value={formData.height}
                      onChange={handleChange}
                      placeholder="170"
                      aria-invalid={!!formErrors.height}
                    />
                    {formErrors.height && (
                      <p className="text-sm text-red-600">
                        {formErrors.height}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input
                      type="number"
                      name="weight"
                      id="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      placeholder="70"
                      aria-invalid={!!formErrors.weight}
                    />
                    {formErrors.weight && (
                      <p className="text-sm text-red-600">
                        {formErrors.weight}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="healthConditions">Condições de Saúde</Label>
                  <Textarea
                    name="healthConditions"
                    id="healthConditions"
                    value={formData.healthConditions}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Liste quaisquer condições de saúde, lesões ou medicamentos que devemos saber"
                    aria-invalid={!!formErrors.healthConditions}
                  />
                  {formErrors.healthConditions && (
                    <p className="text-sm text-red-600">
                      {formErrors.healthConditions}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fitnessGoals">Objetivos Fitness</Label>
                  <Textarea
                    name="fitnessGoals"
                    id="fitnessGoals"
                    value={formData.fitnessGoals}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Quais são seus objetivos fitness? (perda de peso, ganho muscular, etc.)"
                    aria-invalid={!!formErrors.fitnessGoals}
                  />
                  {formErrors.fitnessGoals && (
                    <p className="text-sm text-red-600">
                      {formErrors.fitnessGoals}
                    </p>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button type="button" onClick={prevStep} variant="outline">
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Voltar
                  </Button>

                  <Button type="submit" disabled={loading} className="bg-blue-500 hover:bg-blue-600">
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processando...
                      </>
                    ) : (
                      <>
                        Concluir Cadastro
                        <UserPlus className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          )}

          {currentStep === 3 && (
            <CardContent className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="mt-6 text-2xl font-bold text-gray-900">
                Cadastro Realizado com Sucesso!
              </CardTitle>
              <CardDescription className="mt-2 max-w-md mx-auto">
                Sua conta foi criada com sucesso. Agora você pode acessar todos
                os recursos disponíveis para membros.
              </CardDescription>
              <div className="mt-8">
                <Button asChild className="bg-blue-500 hover:bg-blue-600">
                  <Link href="/auth/login">Fazer Login</Link>
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        {currentStep === 1 && (
          <div className="flex justify-end mt-6">
            <Button onClick={nextStep} className="bg-blue-500 hover:bg-blue-600" >Próximo</Button>
          </div>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Já tem uma conta?{" "}
            <Link
              href="/auth/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Fazer login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
