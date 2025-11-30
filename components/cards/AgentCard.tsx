'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MoreVertical, Activity, Clock, Cpu } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/Sheet'
import { cn } from '@/lib/utils'
import { formatRelativeTime } from '@/lib/utils'

interface AgentCardProps {
  id: string
  name: string
  status: 'online' | 'offline' | 'syncing'
  device: string
  version: string
  lastSync: Date | string
  description?: string
  className?: string
  index?: number
}

export function AgentCard({
  id,
  name,
  status,
  device,
  version,
  lastSync,
  description,
  className,
  index = 0
}: AgentCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false)

  const statusConfig = {
    online: {
      variant: 'success' as const,
      label: 'Online',
      dot: true,
      pulse: true
    },
    offline: {
      variant: 'error' as const,
      label: 'Offline',
      dot: true,
      pulse: false
    },
    syncing: {
      variant: 'default' as const,
      label: 'Syncing',
      dot: true,
      pulse: true
    }
  }

  const config = statusConfig[status]

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.05
      }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        variant="surface"
        className="h-full group cursor-pointer border-border hover:border-border-hover transition-all duration-300"
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                {name}
              </CardTitle>
              {description && (
                <p className="text-sm text-text-muted mt-1">
                  {description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Badge
                variant={config.variant}
                dot={config.dot}
                pulse={config.pulse}
                size="sm"
              >
                {config.label}
              </Badge>

              <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-text-muted hover:text-foreground"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-surface border-border">
                  <SheetHeader>
                    <SheetTitle className="text-foreground">
                      {name}
                    </SheetTitle>
                  </SheetHeader>

                  <div className="mt-8 space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">
                        Status
                      </h4>
                      <Badge
                        variant={config.variant}
                        dot={config.dot}
                        pulse={config.pulse}
                      >
                        {config.label}
                      </Badge>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">
                        Device Information
                      </h4>
                      <div className="space-y-2 text-sm text-text-muted">
                        <div className="flex items-center gap-2">
                          <Cpu className="h-4 w-4" />
                          {device}
                        </div>
                        <div>Version: {version}</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">
                        Activity
                      </h4>
                      <div className="space-y-2 text-sm text-text-muted">
                        <div className="flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          Active for {formatRelativeTime(lastSync)}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Last sync: {formatRelativeTime(lastSync)}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <Button className="w-full" variant="outline">
                        Configure Agent
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-muted">Device</span>
              <span className="text-foreground font-medium">{device}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-muted">Version</span>
              <span className="text-foreground font-medium">{version}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-muted">Last Sync</span>
              <span className="text-foreground font-medium">
                {formatRelativeTime(lastSync)}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-4 text-accent hover:text-accent-hover hover:bg-accent/10"
          >
            View Details
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}