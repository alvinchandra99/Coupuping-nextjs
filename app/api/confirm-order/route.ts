import { NextRequest, NextResponse } from 'next/server'
import { OrderData, RobuxUnitConversionsResponse, RobuxUnitConversion } from '@/types'

interface ProductDetail {
  product: {
    id: number
    name: string
    sell_price_per_unit: number
    sell_price_per_unit_currency_format: string
    last_buy_price: number
    last_buy_price_currency_format: string
  }
}

interface MekariSalesInvoice {
  sales_invoice: {
    transaction_date: string
    transaction_lines_attributes: Array<{
      quantity: number
      rate: number
      discount: number
      product_name: string
      line_tax_id?: number
      line_tax_name?: string
    }>
    shipping_date?: string
    shipping_price?: number
    shipping_address?: string
    is_shipped?: boolean
    ship_via?: string
    reference_no?: string
    tracking_no?: string
    address: string
    term_name: string
    due_date: string
    deposit_to_name?: string
    deposit?: number
    discount_unit: number
    witholding_account_name?: string
    witholding_value?: number
    witholding_type?: string
    discount_type_name?: string
    person_name: string
    warehouse_name?: string
    warehouse_code?: string
    tags?: string[]
    email: string
    transaction_no: string
    message?: string
    memo?: string
    custom_id: string
    source?: string
    use_tax_inclusive?: boolean
    tax_after_discount: boolean
  }
}

async function fetchRobuxUnitConversion(unitId: string): Promise<RobuxUnitConversion | null> {
  try {
    const accessToken = process.env.JURNAL_ACCESS_TOKEN || 'JK37P2WvVRc51zpHvnl2mziCWo8Tv4p9'
    const productId = process.env.ROBUX_PRODUCT_ID || '100829218'
    
    const url = `https://api.jurnal.id/partner/core/api/v1/products/${productId}/unit_conversions?access_token=${accessToken}`
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      console.error('Unit Conversions API Request Failed:')
      console.error('URL:', url)
      console.error('Response Status:', response.status)
      console.error('Response Text:', await response.text())
      throw new Error(`Unit Conversions API error: ${response.status} ${response.statusText}`)
    }

    const data: RobuxUnitConversionsResponse = await response.json()
    
    // Find the specific unit conversion by unit_id
    const unitConversion = data.unit_conversions.find(
      unit => unit.unit_id.toString() === unitId
    )
    
    return unitConversion || null
  } catch (error) {
    console.error('Error fetching unit conversion:', error)
    return null
  }
}

async function fetchProductDetail(productId: number): Promise<ProductDetail> {
  const authPath = process.env.MEKARI_AUTH_PATH || 'demo'
  const apiKey = process.env.MEKARI_API_KEY || '123'
  
  const url = `https://api.jurnal.id/${authPath}/core/api/v1/products/${productId}?access_token=${apiKey}`
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  })

  if (!response.ok) {
    console.error('Product Detail API Request Failed:')
    console.error('URL:', url)
    console.error('Response Status:', response.status)
    console.error('Response Text:', await response.text())
    throw new Error(`Product Detail API error: ${response.status} ${response.statusText}`)
  }

  return await response.json()
}

async function createMekariSalesInvoice(orderData: OrderData, orderId: string, productPrice: number, unitConversion?: RobuxUnitConversion | null): Promise<any> {
  const authPath = process.env.MEKARI_AUTH_PATH || 'demo'
  const apiKey = process.env.MEKARI_API_KEY || '123'
  
  const productName = unitConversion ? unitConversion.unit_name : orderData.product?.name || "Robux"
  
  const salesInvoiceData: MekariSalesInvoice = {
    sales_invoice: {
      transaction_date: new Date().toISOString().split('T')[0],
      transaction_lines_attributes: [
        {
          quantity: 1,
          rate: productPrice,
          discount: 0,
          product_name: "Robux"
          // line_tax_id: 3198,
          // line_tax_name: "ppn"
        }
      ],
      shipping_date: new Date().toISOString().split('T')[0],
      shipping_price: 0,
      shipping_address: "Customer Address",
      is_shipped: true,
      ship_via: "digital",
      reference_no: orderId,
      tracking_no: orderId,
      address: "Customer Address",
      term_name: "Cash on Delivery",
      due_date: new Date().toISOString().split('T')[0],
      deposit_to_name: "Kas",
      deposit: 0,
      discount_unit: 0,
      witholding_account_name: "Kas",
      witholding_value: 0,
      witholding_type: "percent",
      discount_type_name: "percent",
      person_name: "Budi",
      warehouse_name: "Gudang A",
      warehouse_code: "A1234",
      tags: ["Couping"],
      email: orderData.notificationContact.includes('@') ? orderData.notificationContact : "customer@example.com",
      transaction_no: orderId,
      message: `Order for ${productName}`,
      memo: `Notification via ${orderData.notificationMethod}`,
      // custom_id: "invoice_robux",
      source: "COUPING SYSTEM",
      use_tax_inclusive: false,
      tax_after_discount: true
    }
  }

  const url = `https://api.jurnal.id/${authPath}/api/v1/sales_invoices?access_token=${apiKey}`
  const requestOptions = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      // 'apikey': apiKey
    },
    body: JSON.stringify(salesInvoiceData)
  }

  const response = await fetch(url, requestOptions)

  if (!response.ok) {
    console.error('Mekari API Request Failed:')
    console.error('URL:', url)
    console.error('Method:', requestOptions.method)
    console.error('Headers:', requestOptions.headers)
    console.error('Body:', requestOptions.body)
    console.error('Response Status:', response.status)
    console.error('Response Text:', await response.text())
    throw new Error(`Mekari API error: ${response.status} ${response.statusText}`)
  }

  return await response.json()
}

async function generatePaymentLink(invoiceId: string): Promise<string | null> {
  const authPath = process.env.MEKARI_AUTH_PATH || 'demo'
  const apiKey = process.env.MEKARI_API_KEY || '123'
  
  const url = `https://api.jurnal.id/${authPath}/api/v1/sales_invoices/${invoiceId}/register_tiny_url?access_token=${apiKey}`
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'apikey': apiKey
    }
  })

  if (!response.ok) {
    console.error('Payment Link API Request Failed:')
    console.error('URL:', url)
    console.error('Response Status:', response.status)
    console.error('Response Text:', await response.text())
    return null
  }

  const data = await response.json()
  return data.url || null
}

export async function POST(request: NextRequest) {
  try {
    const body: OrderData = await request.json()

    // Validate required fields
    if (!body.product || !body.username || !body.password) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate backup codes
    const backupCodesValid = body.backupCodes.every(
      code => code.length === 9 && /^[a-zA-Z0-9]{9}$/.test(code)
    )
    
    if (!backupCodesValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid backup codes' },
        { status: 400 }
      )
    }

    // Validate notification method and contact
    if (!body.notificationMethod || !body.notificationContact) {
      return NextResponse.json(
        { success: false, message: 'Notification method and contact are required' },
        { status: 400 }
      )
    }

    // Generate order ID
    const orderId = `CPG${Date.now()}${Math.floor(Math.random() * 1000)}`

    // Fetch unit conversion details to get the actual price and data
    let productPrice = parseFloat(body.product.price.replace(/[^\d]/g, '')) || 0
    let unitConversion: RobuxUnitConversion | null = null
    
    if (body.product.id) {
      try {
        unitConversion = await fetchRobuxUnitConversion(body.product.id)
        if (unitConversion) {
          productPrice = unitConversion.sell_price_per_unit
          console.log('Unit conversion fetched:', unitConversion.unit_name, 'Price:', productPrice)
        } else {
          console.log('Unit conversion not found, using fallback price from order data:', productPrice)
        }
      } catch (error) {
        console.error('Failed to fetch unit conversion:', error)
        console.log('Using fallback price from order data:', productPrice)
      }
    }

    // Create sales invoice in Mekari
    let mekariResponse = null
    let paymentUrl = null
    try {
      mekariResponse = await createMekariSalesInvoice(body, orderId, productPrice, unitConversion)
      console.log('Mekari sales invoice created:', mekariResponse)
      
      // Generate payment link if invoice was created successfully
      if (mekariResponse && mekariResponse.sales_invoice && mekariResponse.sales_invoice.id) {
        try {
          paymentUrl = await generatePaymentLink(mekariResponse.sales_invoice.id.toString())
          console.log('Payment link generated:', paymentUrl)
        } catch (error) {
          console.error('Failed to generate payment link:', error)
        }
      }
    } catch (error) {
      console.error('Failed to create Mekari sales invoice:', error)
    }

    // In a real implementation, you would:
    // 1. Store the order in a database
    // 2. Send notification to admin
    // 3. Initialize payment process
    // 4. Send confirmation to user via WhatsApp/Telegram

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Return success response
    return NextResponse.json({
      success: true,
      orderId: orderId,
      message: 'Order confirmed successfully',
      data: {
        product: unitConversion ? unitConversion.unit_name : body.product?.name || "Robux",
        price: productPrice,
        priceFormatted: unitConversion ? unitConversion.sell_price_per_unit_format : body.product?.price || "",
        originalPrice: body.product?.price || "",
        username: body.username,
        notificationMethod: body.notificationMethod,
        notificationContact: body.notificationContact,
        status: 'pending_payment',
        createdAt: new Date().toISOString(),
        unitConversion: unitConversion ? {
          id: unitConversion.id,
          unit_id: unitConversion.unit_id,
          unit_name: unitConversion.unit_name,
          rate: unitConversion.rate,
          sell_price_per_unit: unitConversion.sell_price_per_unit,
          sell_price_per_unit_format: unitConversion.sell_price_per_unit_format
        } : null,
        mekariSalesInvoice: mekariResponse ? {
          id: mekariResponse.sales_invoice?.id,
          transaction_no: mekariResponse.sales_invoice?.transaction_no,
          status: mekariResponse.sales_invoice?.status,
          token: mekariResponse.sales_invoice?.token,
          original_amount: mekariResponse.sales_invoice?.original_amount,
          remaining: mekariResponse.sales_invoice?.remaining
        } : null,
        paymentUrl: paymentUrl
      }
    })
  } catch (error) {
    console.error('Error confirming order:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}