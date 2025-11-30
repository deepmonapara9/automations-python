import { NextResponse } from 'next/server'

export async function GET() {
  // Mock dashboard stats
  const stats = {
    overview: {
      totalAgents: 24,
      activeAgents: 18,
      successRate: 99.8,
      avgResponseTime: 127,
      uptime: 99.99
    },
    performance: {
      requestsProcessed: 1234567,
      dataTransferred: 847, // GB
      errorsReduced: 89,
      efficiencyGain: 23.5 // %
    },
    resources: {
      storageUsed: 7.2, // TB
      storageTotal: 10,
      apiQuotaUsed: 847234,
      apiQuotaTotal: 1000000,
      activeConnections: 1834,
      maxConnections: 2500
    },
    recentActivity: [
      {
        id: '1',
        type: 'success',
        title: 'Production Webhook',
        message: 'Successfully processed 15,234 events',
        timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString()
      },
      {
        id: '2',
        type: 'success',
        title: 'Database Sync',
        message: 'Completed synchronization with replica nodes',
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString()
      },
      {
        id: '3',
        type: 'warning',
        title: 'Email Processor',
        message: 'Queue threshold exceeded, scaling initiated',
        timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString()
      }
    ],
    timestamp: new Date().toISOString()
  }

  return NextResponse.json({
    success: true,
    data: stats
  })
}