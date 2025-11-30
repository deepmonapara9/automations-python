import { NavigationBar } from '@/components/layout/NavigationBar'
import { Footer } from '@/components/layout/Footer'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { DashboardCard, StatsCard, ActivityCard, ProgressCard } from '@/components/cards/DashboardCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { motion } from 'framer-motion'
import {
  Users,
  Activity,
  Zap,
  Clock,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Download,
  Calendar,
  Settings,
  MoreHorizontal
} from 'lucide-react'
import { StaggerContainer, StaggerItem } from '@/components/layout/MotionWrapper'

// Mock data for dashboard
const dashboardData = {
  stats: [
    {
      title: 'Total Agents',
      value: '24',
      trend: { value: '+12%', direction: 'up' as const },
      icon: <Users className="h-5 w-5" />
    },
    {
      title: 'Active Syncs',
      value: '18',
      trend: { value: '+8%', direction: 'up' as const },
      icon: <Activity className="h-5 w-5" />
    },
    {
      title: 'Success Rate',
      value: '99.8%',
      trend: { value: '+0.2%', direction: 'up' as const },
      icon: <CheckCircle className="h-5 w-5" />
    },
    {
      title: 'Avg Response',
      value: '127ms',
      trend: { value: '-15ms', direction: 'down' as const },
      icon: <Zap className="h-5 w-5" />
    }
  ],
  performance: [
    {
      title: 'API Requests',
      value: '1.2M',
      description: 'Total requests processed today',
      icon: <BarChart3 className="h-5 w-5 text-accent" />
    },
    {
      title: 'Data Transferred',
      value: '847GB',
      description: 'Total data synchronized this month',
      icon: <Download className="h-5 w-5 text-success" />
    },
    {
      title: 'Uptime',
      value: '99.99%',
      description: 'System availability over last 30 days',
      icon: <Clock className="h-5 w-5 text-accent" />
    }
  ],
  recentActivity: [
    {
      title: 'Production Webhook',
      description: 'Successfully processed 15,234 events',
      time: '2 minutes ago',
      status: 'success'
    },
    {
      title: 'Database Sync',
      description: 'Completed synchronization with replica nodes',
      time: '5 minutes ago',
      status: 'success'
    },
    {
      title: 'Email Processor',
      description: 'Queue threshold exceeded, scaling initiated',
      time: '12 minutes ago',
      status: 'warning'
    },
    {
      title: 'API Gateway',
      description: 'Rate limiting activated for client ID: 4321',
      time: '18 minutes ago',
      status: 'warning'
    },
    {
      title: 'File Storage',
      description: 'Backup completed to secondary storage',
      time: '1 hour ago',
      status: 'success'
    }
  ],
  progressData: [
    {
      title: 'Storage Usage',
      value: 7.2,
      max: 10,
      label: 'TB used'
    },
    {
      title: 'API Quota',
      value: 847234,
      max: 1000000,
      label: 'requests'
    },
    {
      title: 'Active Connections',
      value: 1834,
      max: 2500,
      label: 'connections'
    }
  ]
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main>
        {/* Header */}
        <SectionContainer className="py-8">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">
                  Dashboard
                </h1>
                <p className="text-lg text-text-muted">
                  Monitor and manage your automation ecosystem
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="success" dot pulse>
                  All Systems Operational
                </Badge>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Last 30 days
                </Button>
                <Button size="sm" className="bg-accent hover:bg-accent-hover">
                  <Settings className="h-4 w-4 mr-2" />
                  Configure
                </Button>
              </div>
            </div>
          </motion.div>
        </SectionContainer>

        {/* Stats Grid */}
        <SectionContainer className="pb-8">
          <StaggerContainer className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardData.stats.map((stat, index) => (
                <StaggerItem key={stat.title}>
                  <StatsCard
                    title={stat.title}
                    value={stat.value}
                    trend={stat.trend}
                    icon={stat.icon}
                    index={index}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </SectionContainer>

        {/* Performance and Activity Grid */}
        <SectionContainer className="pb-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Performance Metrics */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-6">
                  Performance Metrics
                </h2>
                <div className="space-y-6">
                  {dashboardData.performance.map((item, index) => (
                    <StatsCard
                      key={item.title}
                      title={item.title}
                      value={item.value}
                      description={item.description}
                      icon={item.icon}
                      variant="elevated"
                      index={index}
                    />
                  ))}
                </div>
              </div>

              {/* Progress Cards */}
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-6">
                  Resource Usage
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {dashboardData.progressData.map((progress, index) => (
                    <ProgressCard
                      key={progress.title}
                      title={progress.title}
                      value={progress.value}
                      max={progress.max}
                      label={progress.label}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Recent Activity
                </h2>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-4">
                {dashboardData.recentActivity.map((activity, index) => (
                  <ActivityCard key={index} title={activity.title}>
                    <div className="space-y-3">
                      <p className="text-text-muted leading-relaxed">
                        {activity.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {activity.status === 'success' && (
                            <CheckCircle className="h-4 w-4 text-success" />
                          )}
                          {activity.status === 'warning' && (
                            <AlertTriangle className="h-4 w-4 text-warning" />
                          )}
                          <span className="text-sm text-text-muted">
                            {activity.time}
                          </span>
                        </div>

                        <Badge
                          variant={activity.status === 'success' ? 'success' : 'warning'}
                          size="sm"
                        >
                          {activity.status === 'success' ? 'Success' : 'Warning'}
                        </Badge>
                      </div>
                    </div>
                  </ActivityCard>
                ))}
              </div>
            </motion.div>
          </div>
        </SectionContainer>
      </main>

      <Footer />
    </div>
  )
}