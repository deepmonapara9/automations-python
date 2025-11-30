import { NavigationBar } from '@/components/layout/NavigationBar'
import { Footer } from '@/components/layout/Footer'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { AgentCard } from '@/components/cards/AgentCard'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { Plus, Search, Filter } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { StaggerContainer, StaggerItem } from '@/components/layout/MotionWrapper'

// Mock data for agents
const mockAgents = [
  {
    id: '1',
    name: 'Production Webhook',
    status: 'online' as const,
    device: 'AWS EC2',
    version: 'v2.1.0',
    lastSync: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    description: 'Handles production webhook events and data processing'
  },
  {
    id: '2',
    name: 'Database Sync',
    status: 'syncing' as const,
    device: 'GCP Cloud SQL',
    version: 'v2.0.3',
    lastSync: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    description: 'Synchronizes data between primary and replica databases'
  },
  {
    id: '3',
    name: 'Email Processor',
    status: 'online' as const,
    device: 'Docker Container',
    version: 'v2.1.1',
    lastSync: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    description: 'Processes incoming emails and extracts structured data'
  },
  {
    id: '4',
    name: 'API Gateway',
    status: 'offline' as const,
    device: 'Kubernetes Pod',
    version: 'v1.9.5',
    lastSync: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    description: 'Manages API rate limiting and request routing'
  },
  {
    id: '5',
    name: 'File Storage',
    status: 'online' as const,
    device: 'AWS S3',
    version: 'v2.0.8',
    lastSync: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    description: 'Handles file uploads and storage optimization'
  },
  {
    id: '6',
    name: 'Cache Manager',
    status: 'online' as const,
    device: 'Redis Cluster',
    version: 'v2.1.2',
    lastSync: new Date(Date.now() - 1000 * 30), // 30 seconds ago
    description: 'Manages application cache and performance optimization'
  }
]

export default function AgentsPage() {
  const onlineCount = mockAgents.filter(agent => agent.status === 'online').length
  const syncingCount = mockAgents.filter(agent => agent.status === 'syncing').length
  const offlineCount = mockAgents.filter(agent => agent.status === 'offline').length

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main>
        {/* Header Section */}
        <SectionContainer className="py-12">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">
                  Agents
                </h1>
                <p className="text-lg text-text-muted">
                  Autonomous sync processes running on your environments
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-accent hover:bg-accent-hover">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Agent
                </Button>
              </div>
            </div>

            {/* Status Overview */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="bg-surface border border-border rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Online</p>
                    <p className="text-2xl font-bold text-foreground">{onlineCount}</p>
                  </div>
                  <Badge variant="success" dot pulse>
                    Active
                  </Badge>
                </div>
              </div>

              <div className="bg-surface border border-border rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Syncing</p>
                    <p className="text-2xl font-bold text-foreground">{syncingCount}</p>
                  </div>
                  <Badge variant="default" dot pulse>
                    Processing
                  </Badge>
                </div>
              </div>

              <div className="bg-surface border border-border rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-muted">Offline</p>
                    <p className="text-2xl font-bold text-foreground">{offlineCount}</p>
                  </div>
                  <Badge variant="error" dot>
                    Offline
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Search and Filter */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex-1">
                <Input
                  placeholder="Search agents..."
                  leftIcon={<Search className="h-4 w-4" />}
                  className="bg-surface border-border"
                />
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="cursor-pointer hover:border-border-hover">
                  All ({mockAgents.length})
                </Badge>
                <Badge variant="success" className="cursor-pointer hover:bg-success/80">
                  Online ({onlineCount})
                </Badge>
                <Badge variant="error" className="cursor-pointer hover:bg-error/80">
                  Offline ({offlineCount})
                </Badge>
              </div>
            </motion.div>
          </motion.div>
        </SectionContainer>

        {/* Agents Grid */}
        <SectionContainer className="pb-20">
          <StaggerContainer className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockAgents.map((agent, index) => (
                <StaggerItem key={agent.id}>
                  <AgentCard
                    id={agent.id}
                    name={agent.name}
                    status={agent.status}
                    device={agent.device}
                    version={agent.version}
                    lastSync={agent.lastSync}
                    description={agent.description}
                    index={index}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </SectionContainer>
      </main>

      <Footer />
    </div>
  )
}