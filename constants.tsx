
import React from 'react';
import { MetricData, PricingPlan } from './types';

export const MOCK_CHART_DATA: MetricData[] = [
  { name: 'Jan', mrr: 4500, churn: 2.1, users: 1200 },
  { name: 'Fev', mrr: 5200, churn: 1.9, users: 1450 },
  { name: 'Mar', mrr: 6800, churn: 2.3, users: 1800 },
  { name: 'Abr', mrr: 8900, churn: 1.8, users: 2400 },
  { name: 'Mai', mrr: 11200, churn: 1.5, users: 3100 },
  { name: 'Jun', mrr: 14500, churn: 1.2, users: 4200 },
  { name: 'Jul', mrr: 18900, churn: 0.9, users: 5600 },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: 0,
    description: "Ideal para pequenas startups e MVPs.",
    features: [
      "Até 1.000 usuários mensais",
      "3 dashboards customizados",
      "Retenção de 30 dias",
      "Suporte via comunidade"
    ]
  },
  {
    name: "Pro",
    price: 99,
    description: "Para times que precisam escalar rápido.",
    features: [
      "Usuários ilimitados",
      "Dashboards ilimitados",
      "Inteligência Artificial (Gemini)",
      "Integrações Premium",
      "Suporte prioritário"
    ],
    highlighted: true
  },
  {
    name: "Enterprise",
    price: 299,
    description: "Controle total e governança de dados.",
    features: [
      "SSO e SAML",
      "API de exportação bruta",
      "Gerente de conta dedicado",
      "Treinamento de equipe",
      "SLA de 99.9%"
    ]
  }
];

export const INTEGRATIONS = [
  { name: 'Slack', logo: 'https://cdn.simpleicons.org/slack' },
  { name: 'PostHog', logo: 'https://cdn.simpleicons.org/posthog' },
  { name: 'GA4', logo: 'https://cdn.simpleicons.org/googleanalytics' },
  { name: 'HubSpot', logo: 'https://cdn.simpleicons.org/hubspot' },
  { name: 'Salesforce', logo: 'https://cdn.simpleicons.org/salesforce' },
  { name: 'Intercom', logo: 'https://cdn.simpleicons.org/intercom' },
];
