import { Link, useParams } from 'react-router-dom'
import Panel from '../components/shared/Panel'
import StatusBadge from '../components/shared/StatusBadge'
import PositionsTable from '../components/order/PositionsTable'
import { getOrderDetails } from '../data/orders'
import { PDFDownloadLink } from '@react-pdf/renderer'
import InvoiceDocument from '../components/invoice/InvoiceDocument'

const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })

export default function OrderPage() {
  const { orderId } = useParams()
  const details = getOrderDetails(orderId ?? '')
  const order = details?.order
  const positions = details?.positions ?? []
  const payer = details?.payer
  const invoice = details?.invoice
  const matchedCount = positions.filter((position) => position.status === 'Подобрано').length

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 max-sm:pt-2 sm:px-6 sm:py-12 lg:px-8">
      <Link to="/" className="inline-block text-sm font-medium text-brand hover:text-brand-hover max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:px-2">← Назад</Link>
      {!order ? (
        <h1 className="mt-6 text-2xl font-bold text-ink">Заявка не найдена</h1>
      ) : (
          <div className="mt-6 grid items-start gap-6 max-sm:mt-2 max-sm:grid-cols-1 max-sm:gap-3 max-sm:wrap-anywhere lg:grid-cols-[minmax(0,1fr)_120px_320px]">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-stretch">
              <Panel className="h-full max-sm:p-3">
                <div className="grid gap-6 max-sm:gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight text-ink max-sm:text-xl">Заявка {order.id}</h1>
                    {order.date && <p className="mt-2 text-sm text-slate-500">Дата заявки: <time dateTime={order.date}>{date.format(new Date(`${order.date}T00:00:00`))}</time></p>}
                    <div className="mt-3 max-sm:mt-1">
                      <StatusBadge label={order.status} className={order.status === 'Завершена' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10' : 'bg-amber-50 text-amber-700 ring-amber-600/10'} />
                    </div>
                    {positions.length > 0 && <p className="mt-2 text-sm text-slate-500 max-sm:mt-1">Подобрано позиций: {matchedCount} из {positions.length}</p>}
                  </div>
                  <div className="border-t border-slate-100 pt-5 max-sm:pt-2 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
                    <p className="text-sm text-slate-500">Примерная стоимость заявки</p>
                    <p className="mt-1 text-xl font-semibold text-ink max-sm:text-base">{money.format(order.price)}</p>
                    <div className="mt-3 flex items-center gap-2 max-sm:mt-1 max-sm:flex-wrap">
                      <span className="text-sm text-slate-500">Оплата:</span>
                      <StatusBadge label={order.payment} className={order.payment === 'Оплачена' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10' : 'bg-amber-50 text-amber-700 ring-amber-600/10'} />
                    </div>
                  </div>
                </div>
              </Panel>

            </div>

            <div className="min-w-0 max-sm:rounded-2xl max-sm:border max-sm:border-slate-200/80 max-sm:bg-surface max-sm:shadow-sm sm:contents">
              <div className="min-w-0 sm:max-lg:row-start-2 lg:col-span-2 lg:col-start-2 lg:row-start-1 lg:self-stretch">
                <Panel className="h-full max-sm:border-0 max-sm:p-3 max-sm:shadow-none">
                  <h2 className="font-semibold text-ink max-sm:text-sm">Реквизиты плательщика</h2>
                  <dl className="mt-4 grid gap-x-4 gap-y-3 text-sm max-sm:mt-2 max-sm:grid-cols-2 max-sm:gap-2 sm:grid-cols-2">
                    <div><dt className="text-slate-500">Организация</dt><dd className="mt-1 font-medium text-ink">{payer?.name || '—'}</dd></div>
                    <div><dt className="text-slate-500">ИНН / КПП</dt><dd className="mt-1 text-ink">{payer ? `${payer.inn} / ${payer.kpp}` : '—'}</dd></div>
                    <div><dt className="text-slate-500">Адрес</dt><dd className="mt-1 text-ink">{payer?.address || '—'}</dd></div>
                    <div><dt className="text-slate-500">Электронная почта</dt><dd className="mt-1 break-words text-ink max-sm:wrap-anywhere">{payer?.email || '—'}</dd></div>
                  </dl>
                </Panel>
              </div>

              <aside aria-label="Документы заявки" className="min-w-0 max-sm:border-t max-sm:border-slate-200/80 sm:max-lg:row-start-4 lg:col-start-3 lg:row-start-2">
                <Panel className="max-sm:border-0 max-sm:p-3 max-sm:shadow-none">
                  <h2 className="font-semibold text-ink max-sm:text-sm">Счёт</h2>
                  <dl className="mt-4 space-y-3 text-sm max-sm:mt-2 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-sm:space-y-0">
                    <div><dt className="text-slate-500">Номер</dt><dd className="mt-1 text-ink">{invoice?.number || '—'}</dd></div>
                    <div><dt className="text-slate-500">Плательщик</dt><dd className="mt-1 text-ink">{payer?.name || '—'}</dd></div>
                  </dl>
                  {invoice && details && <div className="mt-4 flex justify-center max-sm:mt-2">
                    <PDFDownloadLink document={<InvoiceDocument order={details.sourceOrder} invoice={invoice} payer={payer} positions={details.sourcePositions} />} fileName={`invoice-${invoice.number.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`} className="inline-flex rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand max-sm:min-h-11 max-sm:w-full max-sm:items-center max-sm:justify-center max-sm:text-center">{({ loading, error }) => error ? 'Ошибка создания отчёта' : loading ? 'Создание отчёта…' : 'Скачать PDF - отчёт'}</PDFDownloadLink>
                  </div>}
                </Panel>
              </aside>
            </div>

            <div className="min-w-0 sm:max-lg:row-start-3 lg:col-span-2 lg:col-start-1 lg:row-start-2">
              <PositionsTable positions={positions} />
            </div>
          </div>
      )}
    </main>
  )
}
