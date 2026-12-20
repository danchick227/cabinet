import { Link, useParams } from 'react-router-dom'
import Panel from '../components/shared/Panel'
import StatusBadge from '../components/shared/StatusBadge'
import PositionsTable from '../components/order/PositionsTable'
import { getOrderDetails } from '../data/orders'
import { PDFDownloadLink } from '@react-pdf/renderer'
import InvoiceDocument from '../components/invoice/InvoiceDocument'

const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })

export default function OrderPage() {
  const { orderId } = useParams()
  const details = getOrderDetails(orderId ?? '')
  const order = details?.order
  const positions = details?.positions ?? []
  const payer = details?.payer
  const invoice = details?.invoice
  const matchedCount = positions.filter((position) => position.status === 'Подобрано').length

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link to="/" className="inline-block text-sm font-medium text-brand hover:text-brand-hover">← Назад</Link>
      {!order ? (
        <h1 className="mt-6 text-2xl font-bold text-ink">Заявка не найдена</h1>
      ) : (
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_120px_320px]">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-stretch">
              <Panel className="h-full">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight text-ink">Заявка {order.id}</h1>
                    <div className="mt-3">
                      <StatusBadge label={order.status} className={order.status === 'Завершена' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10' : 'bg-amber-50 text-amber-700 ring-amber-600/10'} />
                    </div>
                    {positions.length > 0 && <p className="mt-2 text-sm text-slate-500">Подобрано позиций: {matchedCount} из {positions.length}</p>}
                  </div>
                  <div className="border-t border-slate-100 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
                    <p className="text-sm text-slate-500">Примерная стоимость заявки</p>
                    <p className="mt-1 text-xl font-semibold text-ink">{money.format(order.price)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-sm text-slate-500">Оплата:</span>
                      <StatusBadge label={order.payment} className={order.payment === 'Оплачена' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10' : 'bg-amber-50 text-amber-700 ring-amber-600/10'} />
                    </div>
                  </div>
                </div>
              </Panel>

            </div>

            <div className="min-w-0 lg:col-span-2 lg:col-start-2 lg:row-start-1 lg:self-stretch">
              <Panel className="h-full">
                <h2 className="font-semibold text-ink">Реквизиты плательщика</h2>
                <dl className="mt-4 grid gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-slate-500">Организация</dt><dd className="mt-1 font-medium text-ink">{payer?.name || '—'}</dd></div>
                  <div><dt className="text-slate-500">ИНН / КПП</dt><dd className="mt-1 text-ink">{payer ? `${payer.inn} / ${payer.kpp}` : '—'}</dd></div>
                  <div><dt className="text-slate-500">Адрес</dt><dd className="mt-1 text-ink">{payer?.address || '—'}</dd></div>
                  <div><dt className="text-slate-500">Электронная почта</dt><dd className="mt-1 break-words text-ink">{payer?.email || '—'}</dd></div>
                </dl>
              </Panel>
            </div>

            <div className="min-w-0 lg:col-span-2 lg:col-start-1 lg:row-start-2">
              <PositionsTable positions={positions} />
            </div>

            <aside aria-label="Документы заявки" className="min-w-0 lg:col-start-3 lg:row-start-2">
              <Panel>
                <h2 className="font-semibold text-ink">Счёт</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div><dt className="text-slate-500">Номер</dt><dd className="mt-1 text-ink">{invoice?.number || '—'}</dd></div>
                  <div><dt className="text-slate-500">Плательщик</dt><dd className="mt-1 text-ink">{payer?.name || '—'}</dd></div>
                </dl>
                {invoice && details && <div className="mt-4 flex justify-center">
                  <PDFDownloadLink document={<InvoiceDocument order={details.sourceOrder} invoice={invoice} payer={payer} positions={details.sourcePositions} />} fileName={`invoice-${invoice.number.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`} className="inline-flex rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">{({ loading, error }) => error ? 'Ошибка создания отчёта' : loading ? 'Создание отчёта…' : 'Скачать PDF - отчёт'}</PDFDownloadLink>
                </div>}
              </Panel>
            </aside>
          </div>
      )}
    </main>
  )
}
