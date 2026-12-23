import { Clock } from 'lucide-react'

interface Props {
  title: string
}

export default function SectionPage({ title }: Props) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">
          {title}
        </h2>
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
          <p className="text-sm text-slate-400">
            Раздел «{title}» — заглушка
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Наполнение на следующих этапах
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">
          Ближайшие события
        </h2>
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
          <Clock size={32} className="mx-auto text-slate-300 mb-2" />
          <p className="text-sm text-slate-400">
            Сводка сроков и ближайших событий
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Заглушка — наполнение на следующих этапах
          </p>
        </div>
      </section>
    </div>
  )
}