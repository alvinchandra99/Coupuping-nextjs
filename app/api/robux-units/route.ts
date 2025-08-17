import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const accessToken = searchParams.get('access_token') || 'JK37P2WvVRc51zpHvnl2mziCWo8Tv4p9'
    const productId = searchParams.get('product_id') || '100829218'

    const apiUrl = `https://api.jurnal.id/partner/core/api/v1/products/${productId}/unit_conversions?access_token=${accessToken}`

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching Robux units:', error)
    return NextResponse.json(
      { error: 'Failed to fetch Robux units' },
      { status: 500 }
    )
  }
}