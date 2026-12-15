import Image from "next/image";

function AccordList({ accords, isDemo }) {
  const measured = accords
    .filter(({ intensity }) => Number.isFinite(intensity) && intensity >= 0 && intensity <= 100)
    .sort((a, b) => b.intensity - a.intensity);
  const unmeasured = accords.filter((accord) => !measured.includes(accord));

  if (!accords.length) {
    return <p className="text-sm text-text-secondary">آکوردهای اصلی هنوز ثبت نشده‌اند.</p>;
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-1 lg:justify-center">
      {measured.length > 0 && (
        <>
          <p className="text-sm leading-7 text-text-secondary">
            {isDemo
              ? "شدت‌ها آزمایشی‌اند و بیانگر اندازه‌گیری واقعی نیستند."
              : "هرچه نوار بلندتر باشد، آن ویژگی بویایی برجسته‌تر است."}
          </p>
          <ul className="space-y-3 sm:space-y-4 lg:space-y-6" aria-label={isDemo ? "شدت آزمایشی آکوردها" : "شدت نسبی آکوردهای بویایی"}>
            {measured.map(({ id, name, intensity }) => (
              <li key={id} className="grid grid-cols-[minmax(4.5rem,0.9fr)_minmax(0,2fr)] items-center gap-3 sm:grid-cols-[minmax(5.5rem,0.9fr)_minmax(0,2fr)] sm:gap-4">
                <span className="break-words text-sm sm:text-base font-medium text-text-primary">{name}</span>
                <div
                  role="meter"
                  aria-label={`${name}${isDemo ? " (آزمایشی)" : ""}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={intensity}
                  className="h-3 overflow-hidden rounded-full bg-brand-primary-subtle"
                >
                  <div className="h-full rounded-full bg-brand-primary" style={{ width: `${intensity}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      {unmeasured.length > 0 && (
        <div>
          {measured.length > 0 && <p className="mb-2 text-xs text-text-secondary">شدت ثبت‌نشده</p>}
          <ul className="flex flex-wrap gap-2" aria-label="آکوردهای بدون شدت ثبت‌شده">
            {unmeasured.map(({ id, name }) => (
              <li key={id} className="rounded-full border border-border-subtle bg-surface-card px-3 py-1.5 text-sm text-text-primary">{name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function NoteRow({ note }) {
  return (
    <article className="grid min-w-0 gap-2 py-2.5 sm:gap-3 sm:py-3 first:pt-1 last:pb-0 min-[375px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:grid-cols-[minmax(8rem,0.85fr)_minmax(0,1.15fr)] sm:items-center sm:gap-4">
      <div>
        <h4 className="text-base font-semibold text-brand-primary-hover">{note.title}</h4>
        {note.description && <p className="mt-1 text-sm leading-7 text-text-secondary">{note.description}</p>}
      </div>
      {note.ingredients.length > 0 && (
        <ul className="flex flex-wrap items-start gap-x-2 gap-y-2 sm:gap-x-3 sm:gap-y-3">
          {note.ingredients.map(({ id, name, imageUrl }) => (
            <li key={id} className={imageUrl ? "flex w-[64px] min-w-0 flex-col items-center gap-1.5 text-center sm:w-[88px]" : "min-w-0 self-center rounded-full border border-border-subtle px-3 py-1.5 text-center"}>
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt=""
                  loading="eager"
                  width={80}
                  height={80}
                  className="size-[64px] rounded-lg border border-border-subtle bg-surface-card object-contain sm:size-[80px]"
                />
              ) : null}
              <span className="w-full break-words text-sm font-medium leading-6 text-text-primary">{name}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function FragranceNotes({ content }) {
  const { notes = [], accords = [], fragranceFamily, accordIntensityIsDemo = false } = content;

  return (
    <section
      id="fragrance-notes"
      dir="rtl"
      aria-labelledby="fragrance-notes-title"
      className="scroll-mt-[calc(var(--product-header-height)+var(--product-nav-height)+12px)] rounded-2xl border border-border-default bg-surface-card p-3 sm:p-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="min-w-0">
          <h2 id="fragrance-notes-title" className="text-lg font-bold text-text-primary sm:text-2xl">شخصیت رایحه</h2>
          {content.tagline && <p className="mt-2 text-sm leading-7 text-text-secondary">{content.tagline}</p>}
          {content.fragranceReference && <p className="mt-2 text-sm leading-7 text-text-secondary">نمایه آزمایشی رایحه مرجع: {content.fragranceReference}؛ تطابق با بسته یا سمپل واقعی هنوز تأیید نشده است.</p>}
        </div>
        {fragranceFamily && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-border-default bg-surface-card px-4 py-3">
            <span className="text-sm text-text-secondary">گروه بویایی</span>
            <span className="text-sm font-semibold text-brand-primary">{fragranceFamily}</span>
          </div>
        )}
      </header>

      <div className="mt-4 sm:mt-5 grid items-stretch gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
        <div className="min-w-0 bg-surface-card">
          <h3 className="mb-3 text-lg font-bold text-text-primary">نت‌های رایحه</h3>
          {notes.length > 0 ? (
            <div className="divide-y divide-border-subtle">
              {notes.map((note) => <NoteRow key={note.id} note={note} />)}
            </div>
          ) : (
            <p className="text-sm leading-7 text-text-secondary">اطلاعات نت‌های این محصول هنوز ثبت نشده است.</p>
          )}
        </div>
        <div className="flex min-w-0 flex-col border-t border-border-default bg-surface-card pt-4 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
          <h3 className="mb-4 text-lg font-bold text-text-primary">آکوردهای اصلی</h3>
          <AccordList accords={accords} isDemo={accordIntensityIsDemo} />
        </div>
      </div>
    </section>
  );
}
