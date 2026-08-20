import { Heart, Leaf, MapPin, Phone, Clock } from "lucide-react"
import { CONTACTS } from "@/lib/data"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-cream-deep py-12">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-olive text-white">
              <Leaf className="size-5" />
            </span>
            <span className="font-heading text-xl font-semibold text-graphite">
              Cuerpo
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-graphite-soft">
            Мастерская по телу. Станем скульпторами вашего тела — лепим тело, в котором хочется жить.
          </p>
        </div>

        <div>
          <div className="mb-4 text-xs font-bold uppercase tracking-widest text-graphite-soft">Контакты</div>
          <div className="flex flex-col gap-3">
            <a href={CONTACTS.phoneHref} className="flex items-center gap-2.5 text-sm font-semibold text-graphite transition-colors hover:text-olive">
              <Phone className="size-4 text-olive" />
              {CONTACTS.phone}
            </a>
            <div className="flex items-center gap-2.5 text-sm text-graphite-soft">
              <MapPin className="size-4 text-terracotta" />
              {CONTACTS.address}
            </div>
            <div className="flex items-center gap-2.5 text-sm text-graphite-soft">
              <Clock className="size-4 text-olive-muted" />
              {CONTACTS.hours}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-4 text-xs font-bold uppercase tracking-widest text-graphite-soft">Соцсети</div>
          <div className="flex flex-col gap-2">
            <a href="https://vk.com/cuerpo_massage" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-graphite-soft transition-colors hover:text-olive">
              VKонтакте
            </a>
            <a href={CONTACTS.tg} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-graphite-soft transition-colors hover:text-olive">
              Telegram / WhatsApp
            </a>
            <a href={CONTACTS.yclients} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-graphite-soft transition-colors hover:text-olive">
              Онлайн-запись
            </a>
          </div>
        </div>
      </div>

      <div className="container-x mt-10 flex items-center justify-center gap-1.5 border-t border-border pt-6 text-xs text-graphite-soft">
        <span>Сделано с</span>
        <Heart className="size-3 fill-terracotta text-terracotta" />
        <span>для Cuerpo</span>
      </div>
    </footer>
  )
}