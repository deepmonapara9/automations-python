import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: 'AutoSyncer API v1.0',
    endpoints: {
      agents: '/api/agents',
      dashboard: '/api/dashboard/stats',
      sync: '/api/sync',
      status: '/api/status'
    },
    version: '1.0.0',
    status: 'operational'
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Mock API response for creating agents
    const response = {
      success: true,
      data: {
        id: Math.random().toString(36).substring(7),
        name: body.name || 'New Agent',
        status: 'pending',
        created: new Date().toISOString()
      },
      message: 'Agent created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    )
  }
}