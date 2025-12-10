import { NextResponse } from 'next/server'
import { MercadoPagoConfig, Preference } from 'mercadopago'

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MP_ACCESS_TOKEN || '' 
})

export async function POST(request: Request) {
  try {
    if (!process.env.MP_ACCESS_TOKEN) {
      return NextResponse.json({ error: "Token no configurado" }, { status: 500 })
    }

    const body = await request.json()
    const { items } = body 

    // 1. Items: ID simple y precio entero para evitar problemas de decimales
    const formattedItems = items.map((item: any) => {
      return {
        id: "item-123", 
        title: item.title || "Producto Demo",
        quantity: 1, 
        unit_price: Number(item.unit_price) || 100,
        currency_id: 'ARS',
      };
    });

    const backUrls = {
      success: "http://localhost:3000/success",
      failure: "http://localhost:3000/failure",
      pending: "http://localhost:3000/pending",
    };

    const preference = new Preference(client)

    // 2. Preferencia "A prueba de fallos"
    // ELIMINAMOS: expiration_date_from, expiration_date_to, expires (Causan errores si la hora local difiere)
    // ELIMINAMOS: binary_mode (Para flujo estándar)
    const preferenceData = {
      items: formattedItems,
      payer: {
        email: `test_user_${Date.now()}@test.com`,
        // No enviamos DNI/Dirección para no chocar con validaciones de fraude en navegadores estrictos
      },
      back_urls: backUrls,
      auto_return: undefined, // Desactivado para evitar error 400 en localhost

      // MANTENEMOS: Exclusión de efectivo.
      // Sin DNI, los métodos offline (Rapipago) rompen la UI. Esto fuerza solo Tarjeta.
      payment_methods: {
        excluded_payment_types: [
            { id: "ticket" }, 
            { id: "atm" },
            { id: "bank_transfer" }
        ],
        installments: 6 
      },
      statement_descriptor: "MI TIENDA"
    };

    console.log("🔹 Creando preferencia estable (Sin fechas)...");

    const result = await preference.create({
      body: preferenceData as any
    })

    console.log("✅ Preferencia creada:", result.id);
    
    return NextResponse.json({ url: result.init_point })

  } catch (error: any) {
    console.error("❌ Error al crear preferencia:", error)
    return NextResponse.json({ 
        error: error.message,
        details: error.cause || error 
    }, { status: 500 })
  }
}