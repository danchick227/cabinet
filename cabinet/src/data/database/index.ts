import Papa from 'papaparse'
import organizationsCsv from './tables/organizations.csv?raw'
import ordersCsv from './tables/orders.csv?raw'
import positionsCsv from './tables/positions.csv?raw'
import invoicesCsv from './tables/invoices.csv?raw'

export type OrganizationRow = { id: string; name: string; inn: string; kpp: string; address: string; email: string; isFictional: string; note: string }
export type OrderRow = { number: string; paymentStatus: string; currency: string; totalKopecks: string; payerId: string; processingNote: string; date?: string; status?: string }
export type PositionRow = { orderNumber: string; id: string; clientName: string; supplierName: string; supplierSku: string; quantity: string; unit: string; unitPriceKopecks: string; shippingEta: string; status: string }
export type InvoiceRow = { number: string; orderNumber: string; filename: string; url: string; isTraining: string; note: string }

function parseTable<T>(name: string, csv: string): T[] {
  const result = Papa.parse<T>(csv.replace(/\r\n?/g, '\n'), { header: true, skipEmptyLines: 'greedy', newline: '\n' })
  if (result.errors.length) throw new Error(`Ошибка чтения ${name}: ${result.errors.map((error) => error.message).join('; ')}`)
  return result.data
}

export function readDatabase() {
  return {
    organizations: parseTable<OrganizationRow>('organizations.csv', organizationsCsv),
    orders: parseTable<OrderRow>('orders.csv', ordersCsv),
    positions: parseTable<PositionRow>('positions.csv', positionsCsv),
    invoices: parseTable<InvoiceRow>('invoices.csv', invoicesCsv),
  }
}
