import { l, type LText } from '@tib/shared';
import type { ClimateZone, DeliveryZone, FoodStatus, LightZone, Limits, MusicZone, ToyBlock, ToyId, ToyStatus, Zone } from './types';

/** Тексты пульта: одинаковые для M3 и HIG. Интерфейс на русском, английский — для гостей на борту. */
export const Y = {
  helm: l('Штурвал', 'Timone'),
  ambience: l('Атмосфера', 'Atmosfera'),
  service: l('Сервис', 'Servizi'),

  youControl: l('Управляете вы', 'Sei al comando'),
  captainControls: l('Управляет капитан', 'Il capitano è al comando'),
  returnPending: l('Ждём ответа капитана', 'In attesa del capitano'),
  handover: l('Передать капитану', 'Passa il comando al capitano'),
  handoverConfirmTitle: l('Передать управление капитану?', 'Passare il comando al capitano?'),
  handoverConfirmText: l('Капитан поведёт яхту сам. Музыка, свет и сервис останутся у вас', 'Il capitano prenderà il timone. Musica, luci e servizi restano a tua disposizione'),
  handoverYes: l('Передать', 'Passa il comando'),
  cancel: l('Отмена', 'Annulla'),
  requestReturn: l('Попросить управление', 'Richiedi il timone'),
  ok: l('Понятно', 'Ho capito'),

  weatherTitle: l('Капитан советует передать управление', 'Il capitano consiglia di passargli il comando'),
  weatherText: l('Ветер усиливается до 24 узлов, волна 1,8 м. Если ничего не выбрать, управление перейдёт капитану через', 'Il vento sale a 24 nodi e le onde raggiungono 1,8 m. Se non scegli, il capitano prenderà il timone tra'),
  handNow: l('Передать сейчас', 'Passa il comando ora'),
  keepHelm: l('Оставить себе', 'Resta al timone'),
  keptNote: l('Хорошо. Пока погода не наладится, скорость ограничена 12 узлами', 'La velocità è limitata a 12 nodi finché il tempo non migliora'),

  stormTitle: l('Шторм. Яхту ведёт капитан', 'Tempesta. Il capitano è al timone'),
  stormText: l('Капитан развернул яхту носом к волне и держит 8 узлов. Платформу и технику убрали, джакузи закрыли. Свет, музыка, климат и заказ еды работают как обычно', 'Il capitano ha orientato la prua verso le onde e procede a 8 nodi. La piattaforma e i mezzi sono stati riposti e l’idromassaggio è chiuso. Luci, musica, climatizzazione e ordini restano disponibili'),

  speed: l('Скорость', 'Velocità'),
  knots: l('уз', 'kn'),
  heading: l('Курс', 'Rotta'),
  wind: l('Ветер', 'Vento'),
  waves: l('Волна', 'Onde'),
  m: l('м', 'm'),
  anchored: l('На якоре', 'All’ancora'),
  underway: l('На ходу', 'In navigazione'),
  throttle: l('Ход', 'Acceleratore'),
  limit: l('Предел', 'Limite'),
  stop: l('Стоп', 'Fermo'),
  slow: l('Малый', 'Lenta'),
  cruise: l('Средний', 'Crociera'),
  full: l('Полный', 'Massima'),
  steer: l('Поворот', 'Sterzo'),
  holdCourse: l('Держать курс', 'Mantieni la rotta'),
  toAnchorage: l('К якорной стоянке', 'Vai all’ancoraggio'),
  anchorageEta: l('Идём к бухте, осталось', 'Verso la baia,'),
  sec: l('с', 's'),
  readOnly: l('Сейчас штурвал у капитана, здесь видно, как идёт яхта', 'Il capitano è al timone. Qui puoi seguire la navigazione'),

  scenes: l('Сцены', 'Atmosfere'),
  music: l('Музыка', 'Musica'),
  volume: l('Громкость', 'Volume'),
  lights: l('Свет', 'Luci'),
  brightness: l('Яркость', 'Luminosità'),
  color: l('Цвет', 'Colore'),
  lightOn: l('Включён', 'Acceso'),
  lightOff: l('выкл.', 'spento'),
  prev: l('Предыдущий трек', 'Brano precedente'),
  next: l('Следующий трек', 'Brano successivo'),
  play: l('Играть', 'Riproduci'),
  pause: l('Пауза', 'Pausa'),

  food: l('Еда и напитки', 'Cibo e bevande'),
  orderFood: l('Заказать', 'Ordina'),
  deliverTo: l('Куда принести', 'Consegna a'),
  note: l('Комментарий', 'Nota'),
  notePlaceholder: l('Например, без льда', 'Per esempio, senza ghiaccio'),
  send: l('Отправить', 'Invia'),
  nothingOrdered: l('Пока ничего не заказано', 'Nessun ordine'),
  jacuzzi: l('Джакузи', 'Idromassaggio'),
  water: l('Вода', 'Acqua'),
  target: l('Нужно', 'Temperatura desiderata'),
  bubbles: l('Пузыри', 'Bolle'),
  jacuzziClosed: l('Закрыто на время шторма', 'Chiuso durante la tempesta'),
  climate: l('Климат', 'Climatizzazione'),
  toys: l('Платформа и техника', 'Piattaforma e mezzi'),
  deploy: l('Подготовить', 'Prepara'),
  stow: l('Убрать', 'Riponi'),

  demo: l('Демо', 'Demo'),
  demoHint: l('Долгое нажатие на название яхты открывает демо-панель', 'Tieni premuto il nome dello yacht per aprire il pannello demo'),
  demoWeather: l('Погодное предупреждение', 'Allerta meteo'),
  demoStorm: l('Шторм', 'Tempesta'),
  demoClear: l('Погода наладилась', 'Il tempo è migliorato'),
  demoApprove: l('Капитан вернул управление', 'Il capitano restituisce il timone'),
  demoDeny: l('Капитан отказал', 'Il capitano rifiuta'),
  demoDeliver: l('Еду принесли', 'Ordine consegnato'),
  demoZone: l('Зона', 'Zona'),
  demoReset: l('Сбросить всё', 'Ripristina tutto'),
} satisfies Record<string, LText>;

export type YKey = keyof typeof Y;

export const ZONE_LABEL: Record<Zone, LText> = {
  open: l('Открытое море', 'Mare aperto'),
  coastal: l('У берега', 'Sottocosta'),
  harbor: l('Гавань', 'Porto'),
};

export const LIMIT_REASON: Record<NonNullable<Limits['reason']>, LText> = {
  harbor: l('рядом гавань', 'porto vicino'),
  coastal: l('у берега', 'acque costiere'),
  weather: l('из-за погоды', 'per il maltempo'),
  anchored: l('яхта на якоре', 'all’ancora'),
  notInControl: l('управляет капитан', 'comanda il capitano'),
};

export const MUSIC_ZONE: Record<MusicZone, LText> = { deck: l('Палуба', 'Ponte'), salon: l('Салон', 'Salone'), cabins: l('Каюты', 'Cabine') };
export const LIGHT_ZONE: Record<LightZone, LText> = {
  deck: l('Палуба', 'Ponte'),
  salon: l('Салон', 'Salone'),
  cabins: l('Каюты', 'Cabine'),
  underwater: l('Подводная подсветка', 'Sott’acqua'),
};
export const CLIMATE_ZONE: Record<ClimateZone, LText> = { salon: l('Салон', 'Salone'), master: l('Мастер-каюта', 'Cabina armatoriale'), guests: l('Гостевые каюты', 'Cabine ospiti') };
export const DELIVERY_ZONE: Record<DeliveryZone, LText> = {
  sundeck: l('Солнечная палуба', 'Ponte prendisole'),
  jacuzzi: l('К джакузи', 'Idromassaggio'),
  salon: l('Салон', 'Salone'),
  bow: l('Нос', 'Prua'),
  master: l('Мастер-каюта', 'Cabina armatoriale'),
};
export const FOOD_STATUS: Record<FoodStatus, LText> = {
  accepted: l('Шеф принял заказ', 'Ordine ricevuto'),
  preparing: l('Готовится', 'In preparazione'),
  onTheWay: l('Уже несут', 'In arrivo'),
  delivered: l('Принесли', 'Consegnato'),
};
export const TOY_LABEL: Record<ToyId, LText> = { platform: l('Кормовая платформа', 'Piattaforma da bagno'), tender: l('Тендер', 'Tender'), jetski: l('Гидроцикл', 'Moto d’acqua') };
export const TOY_STATUS: Record<ToyStatus, LText> = {
  stowed: l('Убрано', 'Riposto'),
  preparing: l('Готовим', 'In preparazione'),
  ready: l('Готово', 'Pronto'),
  stowing: l('Убираем', 'Si ripone'),
};
export const TOY_BLOCK: Record<NonNullable<ToyBlock>, LText> = {
  underway: l('Сначала остановите яхту или встаньте на якорь', 'Ferma lo yacht o getta l’ancora'),
  weather: l('Пока погода плохая, нельзя', 'Non disponibile con il maltempo'),
  emergency: l('Недоступно во время шторма', 'Non disponibile durante la tempesta'),
};

/** Румб для курса: 120 → «ЮВ» */
export function compass(h: number, lang: 'ru' | 'en'): string {
  const ru = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];
  const en = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  const i = Math.round(h / 45) % 8;
  return (lang === 'ru' ? ru : en)[i]!;
}
