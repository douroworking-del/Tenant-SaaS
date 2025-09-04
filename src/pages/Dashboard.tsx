import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/Layout';
import { dashboardAPI } from '../services/api';
import { DashboardData } from '../types';
import { BarChart3, Users, DollarSign, TrendingUp, Scissors, Clock, Calendar } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const dashboardData = await dashboardAPI.getDashboardData();
        setData(dashboardData);
      } catch (err: any) {
        setError(t('errors.failedToLoadData'));
        // Dados mock da barbearia para demo
        setData({
          totalUsers: 8,
          totalRevenue: 12350,
          activeProjects: 24,
          monthlyGrowth: 18.5
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [t]);

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  const stats = [
    {
      title: t('dashboard.totalUsers'),
      value: data?.totalUsers || 0,
      icon: Users,
      color: 'blue',
      change: `+2 ${t('dashboard.thisMonth')}`
    },
    {
      title: t('dashboard.revenue'),
      value: `R$ ${(data?.totalRevenue || 0).toLocaleString('pt-BR')}`,
      icon: DollarSign,
      color: 'green',
      change: `+15% ${t('dashboard.fromLastMonth')}`
    },
    {
      title: 'Agendamentos',
      value: data?.activeProjects || 0,
      icon: Calendar,
      color: 'purple',
      change: `+6 ${t('dashboard.thisWeek')}`
    },
    {
      title: t('dashboard.growthRate'),
      value: `${data?.monthlyGrowth || 0}%`,
      icon: TrendingUp,
      color: 'orange',
      change: t('dashboard.monthlyGrowth')
    }
  ];

  const todayAppointments = [
    { time: '09:00', client: 'João Silva', service: t('dashboard.services.corteBarba'), barber: 'Carlos', status: 'confirmed' },
    { time: '10:30', client: 'Pedro Santos', service: t('dashboard.services.corte'), barber: 'Miguel', status: 'confirmed' },
    { time: '11:00', client: 'Lucas Oliveira', service: t('dashboard.services.apararBarba'), barber: 'Carlos', status: 'in_progress' },
    { time: '14:00', client: 'Rafael Costa', service: t('dashboard.services.corteBarba'), barber: 'André', status: 'pending' },
    { time: '15:30', client: 'Fernando Lima', service: t('dashboard.services.apararBigode'), barber: 'Miguel', status: 'pending' },
  ];

  const recentActivities = [
    { action: t('dashboard.activities.newAppointment'), user: 'João Silva - Corte + Barba', time: '30 min atrás' },
    { action: t('dashboard.activities.serviceCompleted'), user: 'Pedro Santos - Corte', time: '1 hora atrás' },
    { action: t('dashboard.activities.paymentReceived'), user: 'Lucas Oliveira - R$ 45,00', time: '2 horas atrás' },
    { action: t('dashboard.activities.newEmployee'), user: 'André Barbosa', time: '1 dia atrás' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.title')}</h1>
          <p className="text-gray-600">{t('dashboard.subtitle')}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-${stat.color}-50`}>
                    <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Agendamentos de Hoje */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Scissors className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Agendamentos de Hoje</h2>
              </div>
              <div className="space-y-3">
                {todayAppointments.map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{appointment.time}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{appointment.client}</p>
                        <p className="text-xs text-gray-500">{appointment.service} - {appointment.barber}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {appointment.status === 'confirmed' ? 'Confirmado' :
                       appointment.status === 'in_progress' ? 'Em andamento' : 'Pendente'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Atividade Recente */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.recentActivity')}</h2>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.user}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
