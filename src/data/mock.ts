/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
  thumbnail: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'Esportiva' | 'Clínica';
  progress: number;
  image: string;
  lessons: Lesson[];
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Psicologia Esportiva: Alta Performance',
    description: 'Desenvolva a mentalidade de um campeão. Técnicas avançadas de foco e controle de ansiedade.',
    category: 'Esportiva',
    progress: 45,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    lessons: [
      { id: '1-1', title: 'Introdução à Psicologia do Esporte', duration: '12:45', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', completed: true, thumbnail: '' },
      { id: '1-2', title: 'O Flow State: Como Entrar na Zona', duration: '18:20', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', completed: true, thumbnail: '' },
      { id: '1-3', title: 'Lidando com a Frustração do Erro', duration: '15:10', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', completed: false, thumbnail: '' },
      { id: '1-4', title: 'Visualização de Metas a Curto Prazo', duration: '22:00', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', completed: false, thumbnail: '' },
    ]
  },
  {
    id: '2',
    title: 'Equilíbrio Clínico e Bem-estar',
    description: 'Como alinhar a saúde mental do dia a dia com seus objetivos pessoais.',
    category: 'Clínica',
    progress: 10,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop',
    lessons: [
      { id: '2-1', title: 'Ansiedade vs Excitação: A Linha Tênue', duration: '14:30', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', completed: true, thumbnail: '' },
      { id: '2-2', title: 'Rotinas Noturnas para Recuperação Mental', duration: '20:15', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', completed: false, thumbnail: '' },
    ]
  }
];

export const MOCK_PLANS: Plan[] = [
  {
    id: 'plan-atleta',
    name: 'Atleta Pro',
    price: 'R$ 47,00/mês',
    features: [
      'Psicologia Esportiva Completa',
      'Certificado de Performance',
      'Suporte Premium'
    ]
  },
  {
    id: 'plan-clinica',
    name: 'Equilíbrio Clínico',
    price: 'R$ 47,00/mês',
    features: [
      'Psicologia Clínica Completa',
      'Foco em Bem-estar',
      'Suporte Premium'
    ]
  },
  {
    id: 'plan-elite',
    name: 'Elite Total',
    price: 'R$ 87,00/mês',
    features: [
      'Acesso Total (Esportiva + Clínico)',
      'Mentoria Mensal',
      'Todos os Certificados',
      'Prioridade no Suporte'
    ],
    recommended: true
  }
];

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  access: string[]; // IDs of courses or ['all']
  joinedAt: string;
  status: 'active' | 'inactive';
  avatar?: string;
}

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'José Vinícius',
    email: 'admin@elite.com',
    role: 'admin',
    access: ['all'],
    joinedAt: '2023-01-01',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'u2',
    name: 'Atleta Pro',
    email: 'atleta@elite.com',
    role: 'member',
    access: ['1'],
    joinedAt: '2024-02-10',
    status: 'active'
  },
  {
    id: 'u3',
    name: 'Equilíbrio Clínica',
    email: 'clinica@elite.com',
    role: 'member',
    access: ['2'],
    joinedAt: '2024-03-15',
    status: 'active'
  },
  {
    id: 'u4',
    name: 'Membro Premium',
    email: 'premium@elite.com',
    role: 'member',
    access: ['all'],
    joinedAt: '2024-04-05',
    status: 'active'
  }
];

export const MOTIVATIONAL_QUOTES = [
  { text: "A excelência não é um ato, mas um hábito.", author: "Aristóteles" },
  { text: "O sucesso é construído à noite, quando todos estão dormindo.", author: "Desconhecido" },
  { text: "Sua mente é seu maior ativo. Treine-a como se sua vida dependesse disso.", author: "José Vinícius" },
  { text: "O campeão é aquele que se levanta quando não pode mais.", author: "Jack Dempsey" },
  { text: "A força não vem da capacidade física, ela vem de uma vontade indomável.", author: "Mahatma Gandhi" },
  { text: "Limites só existem na sua mente.", author: "Desconhecido" }
];

export interface FinancialData {
  totalRevenue: number;
  monthlyRecurring: number;
  activeSubscriptions: number;
  history: { month: string; value: number }[];
}

export const MOCK_FINANCIAL: FinancialData = {
  totalRevenue: 12450.00,
  monthlyRecurring: 8900.00,
  activeSubscriptions: 142,
  history: [
    { month: 'Jan', value: 8200 },
    { month: 'Fev', value: 9100 },
    { month: 'Mar', value: 11400 },
    { month: 'Abr', value: 12450 },
  ]
};
