import { NextResponse } from 'next/server'

export async function GET() {
  // Mock agents data
  const agents = [
    {
      id: '1',
      name: 'Production Webhook',
      status: 'online',
      device: 'AWS EC2',
      version: 'v2.1.0',
      lastSync: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      description: 'Handles production webhook events and data processing',
      uptime: 99.98,
      requests: 15234
    },
    {
      id: '2',
      name: 'Database Sync',
      status: 'syncing',
      device: 'GCP Cloud SQL',
      version: 'v2.0.3',
      lastSync: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      description: 'Synchronizes data between primary and replica databases',
      uptime: 99.99,
      requests: 8765
    },
    {
      id: '3',
      name: 'Email Processor',
      status: 'online',
      device: 'Docker Container',
      version: 'v2.1.1',
      lastSync: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
      description: 'Processes incoming emails and extracts structured data',
      uptime: 99.95,
      requests: 23456
    }
  ]

  return NextResponse.json({
    success: true,
    data: agents,
    total: agents.length,
    timestamp: new Date().toISOString()
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newAgent = {
      id: Math.random().toString(36).substring(7),
      name: body.name,
      status: 'pending',
      device: body.device || 'Unknown',
      version: body.version || 'v1.0.0',
      lastSync: new Date().toISOString(),
      description: body.description || '',
      uptime: 0,
      requests: 0,
      created: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newAgent,
      message: 'Agent created successfully'
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create agent'
    }, { status: 400 })
  }
}