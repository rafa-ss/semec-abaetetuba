import { ButtonLink } from '@/components/ui/Button'

export function Hero() {
  return (
    <section className="relative isolate min-h-[34rem] overflow-hidden md:min-h-[38rem]">
      <img
        src="/images/hero-escola-ribeirinha.jpg"
        alt="Escola municipal à beira do rio, com embarcações e estudantes chegando pelo cais ao amanhecer"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-veil absolute inset-0" />
      <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 py-14 md:min-h-[38rem] md:justify-center md:px-6 md:py-20">
        <p className="text-[0.72rem] font-bold tracking-[0.2em] text-miriti uppercase">
          Secretaria Municipal de Educação · Abaetetuba / PA
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.12] font-semibold text-white text-balance md:text-6xl">
          Educação que navega com o território
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
          A SEMEC organiza a rede pública no continente, nas estradas e nas ilhas — para que o direito de
          aprender chegue onde o rio chega.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/institucional" variant="gold" size="lg">
            Conheça a SEMEC
          </ButtonLink>
          <ButtonLink to="/servicos" variant="ghost" size="lg">
            Serviços ao cidadão
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
