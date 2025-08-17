import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const username = searchParams.get('username')

  if (!username) {
    return NextResponse.json(
      { error: 'Username is required', exists: false },
      { status: 400 }
    )
  }

  try {
    // In a real implementation, this would check against Roblox API
    // For now, we'll simulate the check
    const simulatedUsernames = [
      'testuser',
      'player123',
      'robuxmaster',
      'gamer2025',
      'coolplayer',
    ]

    const exists = simulatedUsernames.some(
      (u) => u.toLowerCase() === username.toLowerCase()
    )

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (exists) {
      return NextResponse.json({
        exists: true,
        username: username,
      })
    } else {
      // Check if it might be a real Roblox username pattern
      if (/^[a-zA-Z0-9_]+$/.test(username) && username.length >= 3) {
        // Randomly return as existing for demo purposes
        const randomExists = Math.random() > 0.5
        return NextResponse.json({
          exists: randomExists,
          username: randomExists ? username : undefined,
        })
      }
      
      return NextResponse.json({
        exists: false,
      })
    }
  } catch (error) {
    console.error('Error checking username:', error)
    return NextResponse.json(
      { error: 'Internal server error', exists: false },
      { status: 500 }
    )
  }
}