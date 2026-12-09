import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Image } from '@/components/ui/image';
import { Link } from 'react-router-dom';

export default function AcademyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-b from-background to-secondary py-16 md:py-24">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <h1 className="font-heading text-5xl md:text-6xl text-primary mb-4">Academia</h1>
            <p className="font-paragraph text-lg text-secondary max-w-2xl">
              Aprende todo sobre nuestros productos, técnicas de aplicación y guías de color para encontrar la extensión perfecta para ti.
            </p>
          </div>
        </section>

        {/* Color Guide Featured Block */}
        <section className="w-full py-16 md:py-24 bg-background">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
                  Guía de Color
                </h2>
                <p className="font-paragraph text-lg text-secondary mb-8 leading-relaxed">
                  Descubre nuestra completa guía de colores interactiva. Explora todos los tonos disponibles, visualiza cómo se vería cada color y encuentra la combinación perfecta para tu estilo.
                </p>
                <Link
                  to="/academy/color-ring"
                  className="inline-block bg-primary text-primary-foreground font-paragraph px-8 py-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  Explorar Guía de Color
                </Link>
              </div>

              {/* Visual Element */}
              <div className="rounded-lg overflow-hidden min-h-[300px]">
                <Image
                  src="https://static.wixstatic.com/media/37e681_afaa5974b3854f918d8e59af7e06da4b~mv2.png?originWidth=576&originHeight=384"
                  alt="Colorful hair - vibrant pink, blue, and purple waves"
                  width={576}
                  height={384}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <KnowledgeSection />

        {/* Additional Resources Section */}
        <section className="w-full py-16 md:py-24 bg-background">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <h2 className="font-heading text-4xl text-primary mb-12 text-center">
              Más Recursos
            </h2>
            <p className="font-paragraph text-lg text-secondary text-center max-w-2xl mx-auto">
              Accede a nuestras guías de aplicación y aprende las mejores técnicas para cada tipo de extensión.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const KNOWLEDGE_ARTICLES = [{"id": "metodos-de-colocacion-de-extensiones", "title": "Métodos de colocación: entiende la fijación antes de comparar tiempos", "summary": "Microanillos, queratina, cinta y costura: compara cómo se fijan y qué debes confirmar antes de reservar.", "intro": "No todas las extensiones se instalan de la misma manera. El nombre de una punta no basta para elegir herramienta, adhesivo o técnica: confirma la ficha del producto y el sistema para el que fue diseñado.", "headers": ["Familia", "Cómo funciona", "Calor o adhesivo", "Qué confirmar"], "rows": [["I-Tip para microanillos", "Mechones individuales sujetos mediante anillos compatibles", "En los sistemas BELLAMI I-Tip y Donna Bella I-Link consultados, sin calor ni adhesivo", "Compatibilidad de punta y anillo; distribución y carga adecuadas para el cabello natural."], ["Unión de queratina", "Una punta preformada crea la unión mediante el procedimiento del sistema", "Donna Bella Kera-Link utiliza calor; no extrapolar a toda tecnología de unión", "Fórmula de unión, herramienta y protocolo de colocación y retiro. La forma U/V/I por sí sola no autoriza una técnica."], ["Tape-In", "Paneles fijados mediante cinta adhesiva diseñada para extensiones", "Adhesivo; el sistema Donna Bella consultado no requiere calor", "Cinta y removedor compatibles, preparación y cuidados específicos."], ["Weft cosida", "Una cortina se incorpora por costura a una base de instalación", "La fijación por costura no equivale a una unión térmica", "Construcción de la cortina, base compatible, distribución del peso y plan de mantenimiento."]], "note": "Estos ejemplos explican familias técnicas; no certifican compatibilidad con un SKU Luxhair.", "sections": [{"title": "¿Cuánto tarda una colocación?", "paragraphs": ["No hay una duración única. El tiempo cambia según la cantidad de extensiones, el objetivo y el producto. Great Lengths recomienda obtener la estimación durante la consulta.", "Para comparar cotizaciones, pide que indiquen si el tiempo incluye diagnóstico, preparación, retiro previo, colocación, corte de integración y peinado. Una cifra sin ese alcance no permite comparar dos servicios.", "En Luxhair: confirma primero la referencia del producto. El tiempo estimado y la técnica deben corresponder a esa referencia y al servicio concreto, no a una tabla genérica de otra marca."]}, {"title": "Profesional antes que improvisación", "paragraphs": ["Estos esquemas explican diferencias; no sustituyen formación práctica ni son instrucciones de autoaplicación. Una técnica sin calor también requiere controlar la tensión y la distribución del peso. Si la colocación duele, solicita corrección; no normalices el dolor."]}], "closing": "Para tu consulta: lleva tu objetivo de largo o volumen, tu rutina y el nombre exacto del producto. Pide un plan que incluya colocación, mantenimiento y retiro.", "sources": [["BELLAMI I-Tip", "https://www.bellamihair.com/pages/learn-i-tip-hair-extensions"], ["Donna Bella: métodos", "https://donnabellahair.com/pages/shop"], ["Great Lengths FAQ", "https://www.greatlengths.com/en-gb/faq"], ["Great Lengths: cuidados", "https://www.greatlengths.com/faq"], ["American Academy of Dermatology: tracción", "https://www.aad.org/public/diseases/hair-loss/causes/hairstyles"]]}, {"id": "duracion-y-mantenimiento-de-extensiones", "title": "Duración y mantenimiento: no son lo mismo", "summary": "Aprende a distinguir la próxima cita de mantenimiento de la vida útil del cabello de tus extensiones.", "intro": "Cada sistema necesita su propio plan.", "headers": ["Sistema", "Qué se revisa en la cita", "Ejemplo publicado por el fabricante", "Reutilización"], "rows": [["I-Tip con microanillos", "Crecimiento, posición y estado de las fijaciones", "BELLAMI I-Tip: recolocación cada 6–8 semanas", "BELLAMI contempla reutilización de su cabello; no constituye una promesa para otros productos."], ["Unión de queratina / pre-bonded", "Estado de la unión y del cabello natural; momento del retiro profesional", "Great Lengths Pre-bonded: hasta cinco meses, según cuidado y aplicación", "No asumir que el sistema se puede recolocar como un microanillo. Confirmar el protocolo del producto."], ["Tape-In", "Estado del adhesivo y crecimiento; necesidad de retiro y nueva aplicación", "Great Lengths GL Tapes: aproximadamente 4–6 semanas", "El fabricante contempla reutilización de su sistema. Confirmar estado del cabello y consumibles antes de cada nueva aplicación."], ["Weft cosida", "Estado de la base, tensión y crecimiento", "Donna Bella Hybrid Weft: mantenimiento cada 6–8 semanas", "Evaluar por separado el cabello y la base de instalación."]], "note": "Son referencias de productos específicos, no un calendario universal ni una garantía Luxhair. La ficha del producto utilizado y la valoración profesional determinan el plan individual.", "sections": [{"title": "No esperes a la fecha si hay molestias", "paragraphs": ["El dolor, ardor o tensión persistente no son señales que debas soportar para conservar un peinado. Las extensiones demasiado tensas pueden contribuir a la alopecia por tracción. Solicita una revisión; si aparecen zonas de pérdida de cabello o síntomas persistentes, consulta a un dermatólogo."]}, {"title": "Alberca, mar y rutina diaria", "paragraphs": ["Informa a tu estilista si nadas con frecuencia. Great Lengths advierte que la exposición frecuente al mar, al agua clorada y a ambientes de vapor puede afectar sus sistemas. Esto no permite prometer que todas las extensiones duren una cantidad fija de semanas al nadar. Pide indicaciones específicas para tu producto."]}], "closing": "Antes de salir del salón: anota sistema y producto utilizados, fecha de colocación, próxima revisión y cuidados indicados. La duración se planifica; no se adivina.", "sources": [["BELLAMI I-Tip", "https://www.bellamihair.com/pages/learn-i-tip-hair-extensions"], ["Donna Bella: métodos", "https://donnabellahair.com/pages/shop"], ["Great Lengths FAQ", "https://www.greatlengths.com/en-gb/faq"], ["Great Lengths: cuidados", "https://www.greatlengths.com/faq"], ["American Academy of Dermatology: tracción", "https://www.aad.org/public/diseases/hair-loss/causes/hairstyles"]]}, {"id": "remy-vs-cabello-virgen", "title": "Cabello Remy y cabello virgen", "summary": "La diferencia que conviene conocer antes de elegir extensiones.", "intro": "Remy y virgen no son sinónimos ni categorías opuestas. Remy describe la conservación y orientación de las cutículas; virgen se refiere al historial de tratamientos químicos del cabello. Un mismo cabello puede reunir ambas características. Entender esta diferencia ayuda a comparar extensiones sin depender únicamente de palabras que suenan exclusivas.", "headers": ["Lo que quieres saber", "Remy", "Virgen"], "rows": [["Qué característica describe", "Conservación y orientación de las cutículas", "Historial de procesamiento químico"], ["Si puede haber recibido color", "Sí; hay que revisar el producto", "En el sentido estricto, no"], ["Si define una textura específica", "No", "No"], ["Si puede compartir ambas etiquetas", "Sí", "Sí"]], "note": "La comparación distingue características, no establece una clasificación universal de «bueno» y «mejor».", "sections": [{"title": "Qué significa Remy", "paragraphs": ["La cutícula es la capa externa del cabello. En el cabello Remy, las cutículas se conservan y las fibras mantienen una orientación uniforme de raíz a punta. Esta organización ayuda a reducir la fricción entre cabellos y la tendencia a enredarse; no significa que una extensión sea incapaz de formar nudos.", "Remy tampoco significa necesariamente «sin teñir». El cabello puede recibir color o determinados procesos y seguir describiéndose como Remy si conserva las características correspondientes. La palabra, por sí sola, no informa de todos los tratamientos que recibió."]}, {"title": "Qué significa virgen", "paragraphs": ["En su sentido habitual, cabello virgen es cabello humano que no ha sido teñido, decolorado ni modificado químicamente mediante procesos como permanentes o alisados. Describe su historial, no un método de instalación.", "Conviene pedir precisión: ¿la marca habla del cabello al recolectarlo o del producto terminado? También hay que preguntar si la textura es natural o si se creó mediante vapor u otro procedimiento. Las marcas no siempre utilizan los términos de la misma manera, por lo que una etiqueta breve no reemplaza la ficha del producto."]}, {"title": "Un ejemplo para entenderlo", "paragraphs": ["Imagina un cabello sin coloración química, recolectado y preparado conservando las cutículas en una misma dirección: podría describirse como virgen y Remy. Si posteriormente se tiñe y mantiene esas cutículas y su orientación, podría seguir siendo Remy, pero ya no sería virgen en el sentido de «nunca teñido» aplicado al producto terminado.", "Por eso, al comparar un tono natural con unas extensiones previamente coloreadas, pregunta por el proceso real de cada opción, no solamente por el nombre de la colección."]}, {"title": "¿Virgen significa que proviene de una sola persona?", "paragraphs": ["No lo des por hecho. El número de donantes es un dato distinto del historial químico y de la orientación de las fibras. Si necesitas cabello de una sola donante, pide que esa característica se confirme por separado."]}, {"title": "¿Cuál dura más?", "paragraphs": ["No se puede asignar una duración universal a partir de estas dos palabras. El estado del cabello, la elaboración del producto, el procesamiento y el cuidado también influyen. Compara las indicaciones del fabricante para la referencia que realmente vas a comprar."]}, {"title": "¿Puedo decolorar cualquier extensión Remy o virgen?", "paragraphs": ["No conviene decidirlo solo por la etiqueta. Hay fabricantes que desaconsejan aclarar sus extensiones debido al procesamiento previo, y las modificaciones químicas pueden afectar la garantía. Consulta las instrucciones del producto y deja la valoración de color a un profesional; una denominación comercial no es permiso para decolorar."]}, {"title": "Qué preguntar antes de comprar", "paragraphs": ["Para comparar opciones de forma ordenada, pide al proveedor:", "- Confirmación de que las cutículas se conservan y están alineadas.\n- Historial de coloración, decoloración y cambios de textura.\n- Aclaración de si «virgen» describe la materia prima o la extensión terminada.\n- Información verificable sobre el origen y, si se anuncia, el número de donantes.\n- Instrucciones de cuidado, límites de personalización y garantía de esa referencia.", "Guarda las respuestas junto con el nombre y tono del producto. Así tendrás una base concreta para conversar con tu estilista y comparar alternativas, en lugar de depender de una etiqueta aislada."]}], "closing": "Para recordar: Remy responde a cómo están organizadas las fibras; virgen, a qué tratamientos químicos han recibido. La elección debe partir de información verificable del producto y de lo que necesitas para tu servicio.", "sources": [["American Hair Loss Association", "https://www.americanhairloss.org/non-surgical-hair-replacement/hair-types/"], ["La Central del Cabell", "https://www.lacentraldelcabell.com/blog/cabello-natural-remy-que-es/"], ["SL Raw Virgin Hair", "https://slrawvirginhair.com/en-intl/blogs/extension-expert-advice/virgin-hair-vs-remy-hair-everything-you-need-to-know"], ["Queen's Soul Hair", "https://www.queenssoulhair.com/blogs/hair-guide/what-are-remy-human-hair-extensions"], ["BELLAMI", "https://www.bellamihair.com/pages/the-bellami-difference-faq"]]}];
const KNOWLEDGE_CONCEPTS = [["Tiempo de colocación","Lo que dura la cita para instalar el sistema."],["Periodo de uso por aplicación","El tiempo hasta que corresponde revisar, retirar o recolocar las extensiones. No equivale a la vida útil total del cabello."],["Vida útil del cabello reutilizable","El periodo durante el que el cabello puede volver a utilizarse, cuando su condición y el sistema lo permiten. Reutilizar el cabello no significa reutilizar automáticamente el adhesivo, el anillo o la unión."]];
const KNOWLEDGE_SOURCES = [["BELLAMI I-Tip","https://www.bellamihair.com/pages/learn-i-tip-hair-extensions"],["Donna Bella: métodos","https://donnabellahair.com/pages/shop"],["Great Lengths FAQ","https://www.greatlengths.com/en-gb/faq"],["Great Lengths: cuidados","https://www.greatlengths.com/faq"],["American Academy of Dermatology: tracción","https://www.aad.org/public/diseases/hair-loss/causes/hairstyles"]];

function KnowledgeSection() {
  return (
    <section id="knowledge" aria-labelledby="knowledge-title" className="w-full scroll-mt-24 border-y border-primary/10 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[100rem] px-4 md:px-8">
        <p className="mb-3 font-paragraph text-xs uppercase tracking-[0.22em] text-primary/60">Academia · LUX HAIR</p>
        <h2 id="knowledge-title" className="font-heading text-4xl text-primary md:text-5xl">Knowledge</h2>
        <p className="mt-4 max-w-2xl font-paragraph text-lg leading-relaxed text-primary/75">Conoce la fijación. Planifica el mantenimiento. Cuida tu cabello.</p>
        <nav aria-label="Guías de Knowledge" className="my-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_ARTICLES.map((article, index) => <a key={article.id} href={'#'+article.id} className="rounded-2xl border border-primary/15 bg-primary/[0.035] p-6 transition-colors hover:bg-primary/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <span className="text-xs uppercase tracking-widest text-primary/60">Guía 0{index+1}</span>
            <h3 className="mt-4 font-heading text-2xl text-primary">{article.title}</h3>
            <p className="mt-3 font-paragraph leading-relaxed text-primary/75">{article.summary}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-primary">Leer guía →</span>
          </a>)}
          <a href="#como-elegir-extensiones" className="rounded-2xl border border-primary/15 bg-primary/[0.035] p-6 hover:bg-primary/[0.08]"><span className="text-xs uppercase tracking-widest text-primary/60">Guía 04</span><h3 className="mt-4 font-heading text-2xl text-primary">Cómo elegir extensiones de cabello</h3><p className="mt-3 font-paragraph leading-relaxed text-primary/75">Encuentra la opción adecuada para ti: objetivo, método, color y rutina.</p><span className="mt-5 inline-block text-sm font-semibold text-primary">Leer guía →</span></a>
          <a href="#guia-de-largos-de-extensiones" className="rounded-2xl border border-primary/15 bg-primary/[0.035] p-6 transition-colors hover:bg-primary/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><span className="text-xs uppercase tracking-widest text-primary/60">Guía 05</span><h3 className="mt-4 font-heading text-2xl text-primary">¿Qué largo de extensiones elegir?</h3><p className="mt-3 font-paragraph leading-relaxed text-primary/75">Compara medidas en centímetros y pulgadas y visualiza el efecto antes de decidir.</p><span className="mt-5 inline-block text-sm font-semibold text-primary">Leer guía →</span></a>
          <a href="#guia-de-texturas-de-cabello" className="rounded-2xl border border-primary/15 bg-primary/[0.035] p-6 transition-colors hover:bg-primary/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><span className="text-xs uppercase tracking-widest text-primary/60">Guía 06</span><h3 className="mt-4 font-heading text-2xl text-primary">Guía de texturas de cabello</h3><p className="mt-3 font-paragraph leading-relaxed text-primary/75">Conoce 15 nombres de textura y prepara una consulta de color, largo y acabado.</p><span className="mt-5 inline-block text-sm font-semibold text-primary">Leer guía →</span></a>
        </nav>
        <div className="space-y-16">
          {KNOWLEDGE_ARTICLES.map((article, index) => <article key={article.id} id={article.id} className="scroll-mt-24 border-t border-primary/15 pt-10">
            <p className="text-xs uppercase tracking-widest text-primary/60">Knowledge · 0{index+1}</p>
            <h3 className="mt-3 max-w-4xl font-heading text-3xl leading-tight text-primary md:text-4xl">{article.title}</h3>
            {index === 1 && <div className="mt-8"><h4 className="mb-5 font-heading text-2xl text-primary">Tres tiempos que conviene separar</h4><div className="grid gap-4 md:grid-cols-3">{KNOWLEDGE_CONCEPTS.map(([title, body]) => <div key={title} className="rounded-xl border border-primary/15 bg-primary/[0.035] p-5"><h5 className="font-heading text-xl text-primary">{title}</h5><p className="mt-3 font-paragraph leading-relaxed text-primary/80">{body}</p></div>)}</div></div>}
            <p className="my-6 max-w-4xl font-paragraph leading-relaxed text-primary/80">{article.intro}</p>
            <p className="mb-3 text-sm text-primary/60 md:hidden">Desliza la tabla para comparar todos los detalles.</p>
            <div className="max-w-full overflow-x-auto rounded-xl border border-primary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" tabIndex={0} role="region" aria-label={'Comparación: '+article.title}>
              <table className="w-full min-w-[760px] border-collapse text-left font-paragraph text-sm leading-relaxed text-primary/85">
                <caption className="sr-only">{article.title}</caption>
                <thead className="bg-primary/[0.07]"><tr>{article.headers.map(h => <th key={h} scope="col" className="border-b border-primary/15 px-5 py-4 font-semibold text-primary">{h}</th>)}</tr></thead>
                <tbody>{article.rows.map(row => <tr key={row[0]} className="border-b border-primary/10 last:border-0">{row.map((cell, cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row" className="px-5 py-5 align-top font-semibold text-primary">{cell}</th> : <td key={cellIndex} className="px-5 py-5 align-top">{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4 rounded-lg bg-primary/[0.04] p-4 font-paragraph text-sm leading-relaxed text-primary/80">{article.note}</p>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">{article.sections.map(section => <section key={section.title}><h4 className="font-heading text-2xl text-primary">{section.title}</h4>{section.paragraphs.map(p => <div key={p} className="mt-4 font-paragraph leading-relaxed text-primary/80">{p.startsWith('- ') ? <ul className="list-disc space-y-2 pl-5">{p.split('\n').map(item => <li key={item}>{item.replace(/^- /, '')}</li>)}</ul> : <p>{p}</p>}</div>)}</section>)}</div>
            <p className="mt-8 border-l-2 border-primary/40 pl-5 font-paragraph font-medium leading-relaxed text-primary">{article.closing}</p>
            <details className="mt-6 rounded-xl border border-primary/15 p-5"><summary className="cursor-pointer font-paragraph font-semibold text-primary">Fuentes y referencias educativas</summary><ul className="mt-4 space-y-3">{article.sources.map(([label,url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="break-words font-paragraph text-sm text-primary underline underline-offset-4">{label} ↗</a></li>)}</ul></details>
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-primary"><a href={'#'+KNOWLEDGE_ARTICLES[(index + 1) % KNOWLEDGE_ARTICLES.length].id} className="underline underline-offset-4">{'Siguiente: '+KNOWLEDGE_ARTICLES[(index + 1) % KNOWLEDGE_ARTICLES.length].title}</a><a href="#knowledge" className="underline underline-offset-4">Volver a Knowledge ↑</a></div>
          </article>)}
          <ChoiceGuide />
          <LengthGuide />
          <TextureGuide />
        </div>
      </div>
    </section>
  );
}

// Original LUX Hair editorial illustrations: schematic, not installation instructions.
function ChoiceSketch({kind}: {kind: number}) {
  return <svg viewBox="0 0 480 220" role="img" aria-label={['Definir largo y volumen en consulta','Cuatro familias de fijación: cinta, cortina, unión y anillo','Comparar tonos y texturas bajo la misma luz','Organizar una rutina de cuidado y revisión'][kind]} className="w-full rounded-xl bg-[#f5f0e8]" fill="none" stroke="#493b30" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {kind === 0 && <><path d="M100 70a25 25 0 1 0 50 0a25 25 0 1 0-50 0M80 170v-30q0-35 45-35t45 35v30M280 65a25 25 0 1 0 50 0a25 25 0 1 0-50 0M260 170v-30q0-35 45-35t45 35v30"/><path d="M170 65h60v40h-25l-15 15v-15h-20zM350 60v110m-8-95h16m-16 25h16m-16 25h16m-16 25h16" stroke="#a68a58"/></>}
    {kind === 1 && <>{[60,180,300,420].map((x,i)=><g key={x}><path d={`M${x-22} 45h44M${x-16} 80q-10 50 0 90M${x} 80q-8 50 0 90M${x+16} 80q-6 50 0 90`}/>{i===0?<rect x={x-27} y="58" width="54" height="20" rx="4" fill="#cbb78f"/>:i===1?<path d={`M${x-30} 63q15 22 30 0q15 22 30 0`} stroke="#a68a58"/>:i===2?<path d={`M${x-12} 58h24l-5 22h-14z`} fill="#cbb78f"/>:<ellipse cx={x} cy="68" rx="13" ry="10" fill="#cbb78f"/>}<text x={x} y="198" textAnchor="middle" fill="#493b30" stroke="none" fontSize="14">{['Tape','Weft','Unión','Anillo'][i]}</text></g>)}</>}
    {kind === 2 && <>{['#3b2a22','#79523b','#b59064','#d9bc85'].map((c,i)=><g key={c}><path d={`M${95+i*90} 55v105`} stroke={c} strokeWidth="30"/><path d={`M${85+i*90} 55q-12 32 0 52t0 53`} stroke="#f5f0e8" strokeWidth="2"/></g>)}<path d="M60 185h360" stroke="#a68a58"/></>}
    {kind === 3 && <><rect x="65" y="55" width="120" height="115" rx="10"/><path d="M65 85h120M95 40v30M155 40v30M90 110l8 8 15-18M135 110h30M90 145l8 8 15-18M135 145h30" stroke="#a68a58"/><path d="M280 55h65v65h-65zM291 120v48h43v-48M288 65v40m12-40v40m12-40v40m12-40v40m12-40v40"/></>}
  </svg>;
}
function ChoiceGuide() {
  const blocks = [
    {title:'1. Define el resultado que buscas',kind:0,caption:'Consulta: acuerda el largo y el volumen antes de elegir.',paragraphs:['Elegir extensiones no consiste únicamente en añadir largo. Piensa qué te gustaría conseguir: más volumen, mayor longitud o una transformación más visible. Decide si buscas un acabado discreto o con más presencia.','La cantidad de cabello debe guardar proporción con tu cabello natural y con el resultado deseado. Pide a un profesional que valore el peso, la distribución y la cantidad apropiadas para tu caso.']},
    {title:'2. Compara los métodos de colocación',kind:1,caption:'Esquema de fijaciones: cinta, cortina, unión y anillo. No es una guía de autoaplicación.',paragraphs:['Entre las opciones puedes encontrar Tape-In, cortinas o wefts, mechones con unión de queratina, microanillos y opciones temporales como Clip-In o coletas. Cada familia tiene requisitos distintos de colocación, retiro y mantenimiento.','Confirma qué técnica corresponde al producto elegido y si requiere aplicación profesional. El nombre de la punta, por sí solo, no confirma la herramienta ni la compatibilidad. Consulta también nuestra guía de métodos de colocación.']},
    {title:'3. Busca una combinación natural de color y textura',kind:2,caption:'Compara las muestras bajo la misma luz; los tonos dibujados son ilustrativos, no una carta de color.',paragraphs:['Compara el tono de las extensiones con el de tu cabello con buena iluminación. Si tu color tiene luces y varios matices, valora con tu estilista si conviene combinar tonos.','Considera cómo cae tu cabello seco y con su acabado habitual —liso, ondulado o rizado— para elegir una textura que se integre. La pantalla no sustituye una muestra física ni una valoración de color.']},
    {title:'4. Ten en cuenta tu rutina y planifica el cuidado',kind:3,caption:'Rutina y calendario: cuida el cabello y acuerda una revisión según tu sistema.',paragraphs:['Piensa cuánto tiempo dedicas al peinado, si llevas el cabello recogido, haces ejercicio o nadas. Si frecuentas la piscina o el mar, coméntalo antes de elegir y pide instrucciones para el producto concreto.','Desenreda con suavidad desde las puntas hacia arriba, evita tirones y sigue las indicaciones de calor y cuidado de la fijación. Consulta cómo preparar el cabello antes de dormir.','El calendario depende del método, del crecimiento y del estado del cabello. Acuerda cuándo revisar, ajustar o retirar las extensiones; no hay un único intervalo para todos los sistemas. Si la colocación provoca dolor o tensión persistente, solicita una revisión.']}
  ];
  return <article id="como-elegir-extensiones" className="scroll-mt-24 border-t border-primary/15 pt-10">
    <p className="text-xs uppercase tracking-widest text-primary/60">Knowledge · 04</p>
    <h3 className="mt-3 max-w-4xl font-heading text-3xl leading-tight text-primary md:text-4xl">Cómo elegir extensiones de cabello: encuentra la opción adecuada para ti</h3>
    <p className="my-6 max-w-4xl font-paragraph leading-relaxed text-primary/80">Elige con una idea clara del resultado, una referencia de tu color y textura, y un plan compatible con tu vida diaria. Esta guía te ayuda a preparar la conversación con tu estilista.</p>
    <div className="grid gap-10 lg:grid-cols-2">{blocks.map(b=><section key={b.title} className="min-w-0"><h4 className="mb-5 font-heading text-2xl text-primary">{b.title}</h4><figure><ChoiceSketch kind={b.kind}/><figcaption className="mt-3 text-sm leading-relaxed text-primary/65">{b.caption}</figcaption></figure>{b.paragraphs.map(p=><p key={p} className="mt-4 font-paragraph leading-relaxed text-primary/80">{p}</p>)}</section>)}</div>
    <aside className="mt-8 rounded-xl border border-primary/15 bg-primary/[0.035] p-6"><h4 className="font-heading text-2xl text-primary">Antes de decidir</h4><p className="mt-4 font-paragraph leading-relaxed text-primary/80">Lleva a tu consulta una idea del largo y volumen deseados, una referencia de tu tono y textura, y una descripción de tu rutina. Pregunta por colocación, cuidados, mantenimiento y retiro. Confirma siempre las instrucciones de la referencia que realmente vas a usar.</p></aside>
    <div className="mt-6 flex flex-wrap gap-5 text-sm text-primary"><a href="#metodos-de-colocacion-de-extensiones" className="underline underline-offset-4">Comparar métodos de colocación →</a><a href="#duracion-y-mantenimiento-de-extensiones" className="underline underline-offset-4">Planificar el mantenimiento →</a><a href="#knowledge" className="underline underline-offset-4">Volver a Knowledge ↑</a></div>
  </article>;
}

function LengthGuide() {
  return <article id="guia-de-largos-de-extensiones" className="scroll-mt-24 border-t border-primary/15 pt-10">
    <p className="text-xs uppercase tracking-widest text-primary/60">Knowledge · 05</p>
    <h3 className="mt-3 max-w-4xl font-heading text-3xl leading-tight text-primary md:text-4xl">¿Qué largo de extensiones elegir?</h3>
    <p className="mt-5 max-w-3xl font-paragraph text-lg leading-relaxed text-primary/80">Una misma medida puede verse distinta según tu estatura, el punto donde se coloca la extensión y la textura del cabello. Usa esta guía visual para definir el resultado que buscas antes de elegir el largo.</p>
    <div className="mt-9 grid items-start gap-9 lg:grid-cols-[minmax(0,757px)_minmax(260px,1fr)] lg:gap-12">
      <figure className="min-w-0">
        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-[#f7f4f0] p-2 shadow-sm sm:p-4">
          <Image src="https://static.wixstatic.com/media/37e681_83f05e480e6142bf8649207ef56c11cd~mv2.png" alt="Comparación visual de extensiones de 10 a 32 pulgadas, equivalentes aproximadamente a 25 a 80 centímetros, sobre tres tipos de cabello" width="757" height="343" loading="lazy" className="mx-auto block h-auto w-full max-w-[757px] rounded-lg" />
        </div>
        <figcaption className="mt-3 font-paragraph text-sm leading-relaxed text-primary/65">Referencia visual de largo. Las líneas muestran medidas aproximadas; el resultado real varía según el cuerpo y la colocación. <a href="https://static.wixstatic.com/media/37e681_83f05e480e6142bf8649207ef56c11cd~mv2.png" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Ver imagen completa ↗</a></figcaption>
      </figure>
      <div className="space-y-7 font-paragraph text-primary/80">
        <div><span className="text-xs uppercase tracking-widest text-primary/55">01 · Visualiza</span><h4 className="mt-2 font-heading text-2xl text-primary">Elige dónde quieres que termine</h4><p className="mt-3 leading-relaxed">Piensa en el efecto final: más volumen a tu altura actual, largo a media espalda o un cambio más marcado. Usa la imagen como punto de partida, no como una promesa de dónde caerá cada medida.</p></div>
        <div><span className="text-xs uppercase tracking-widest text-primary/55">02 · Mide</span><h4 className="mt-2 font-heading text-2xl text-primary">Comprueba el largo en tu cuerpo</h4><p className="mt-3 leading-relaxed">Con una cinta flexible, mide desde el punto donde se colocará la extensión hasta la altura deseada. Si aún no sabes el método de colocación, revísalo con tu estilista antes de comprar.</p></div>
        <div><span className="text-xs uppercase tracking-widest text-primary/55">03 · Ajusta</span><h4 className="mt-2 font-heading text-2xl text-primary">Considera tu textura</h4><p className="mt-3 leading-relaxed">El cabello ondulado o rizado suele verse más corto que la misma pieza estirada. Confirma cómo se mide el producto que elegiste y compara el largo con una textura similar a la tuya.</p></div>
      </div>
    </div>
    <aside className="mt-9 max-w-4xl rounded-xl border border-primary/15 bg-primary/[0.035] p-6"><h4 className="font-heading text-2xl text-primary">Pulgadas y centímetros</h4><p className="mt-3 font-paragraph leading-relaxed text-primary/80">La imagen redondea las equivalencias: 10″ ≈ 25 cm, 16″ ≈ 40 cm, 20″ ≈ 50 cm, 24″ ≈ 60 cm y 32″ ≈ 80 cm. Una pulgada equivale exactamente a 2.54 cm; consulta la medida publicada para cada referencia.</p></aside>
    <div className="mt-6 flex flex-wrap gap-5 text-sm text-primary"><a href="#como-elegir-extensiones" className="underline underline-offset-4">Ver la guía para elegir extensiones →</a><a href="#knowledge" className="underline underline-offset-4">Volver a Knowledge ↑</a></div>
  </article>;
}

const TEXTURE_REFERENCE = [
  ['Loose Curly', 'Rizo suelto'],
  ['Deep Curly', 'Rizo cerrado'],
  ['Kinky Curly', 'Rizo muy cerrado'],
  ['Water Waver', 'Onda efecto agua'],
  ['Natural Wave', 'Onda natural'],
  ['15mm Curly', 'Rizo de 15 mm'],
  ['Loose Wave', 'Onda suelta'],
  ['Deep 曲', 'Nombre de referencia por confirmar'],
  ['Body Wave', 'Onda con cuerpo'],
  ['Kinky Straight', 'Liso con textura'],
  ['4.5mm Curly', 'Rizo de 4.5 mm'],
  ['Big Wave', 'Onda amplia'],
  ['New Curly', 'New Curly'],
  ['Deep Body', 'Deep Body'],
  ['New NW', 'Nombre de referencia por confirmar'],
] as const;

function TextureGuide() {
  return (
    <article id="guia-de-texturas-de-cabello" className="scroll-mt-24 border-t border-primary/15 pt-10">
      <p className="text-xs uppercase tracking-widest text-primary/60">Knowledge · 06</p>
      <h3 className="mt-3 max-w-4xl font-heading text-3xl leading-tight text-primary md:text-4xl">Guía de texturas de cabello</h3>
      <p className="mt-5 max-w-3xl font-paragraph leading-relaxed text-primary/80">Estas son las denominaciones de la referencia de texturas. Úsalas para describir el acabado que buscas y confirma la muestra real antes de elegir. Esta guía no representa disponibilidad de inventario.</p>
      <figure className="mt-8 max-w-[750px] overflow-hidden rounded-2xl border border-primary/10 bg-white">
        <a href="https://static.wixstatic.com/media/37e681_89d43c93084b4433bf2d2b9d68e7cc3c~mv2.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Abrir la guía visual de texturas en tamaño completo">
          <Image src="https://static.wixstatic.com/media/37e681_89d43c93084b4433bf2d2b9d68e7cc3c~mv2.jpeg" alt="Comparación visual de quince texturas de cabello, de rizos cerrados a ondas y cabello liso" width="750" height="750" loading="lazy" className="block h-auto w-full object-contain" />
        </a>
        <figcaption className="px-4 py-3 font-paragraph text-sm text-primary/65">Referencia visual de texturas. Toca la imagen para verla completa.</figcaption>
      </figure>
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Quince nombres de textura">
        {TEXTURE_REFERENCE.map(([original, spanish], index) => <div key={original} className="min-w-0 rounded-xl border border-primary/15 bg-primary/[0.035] p-5">
          <span className="font-paragraph text-xs uppercase tracking-[0.16em] text-primary/55">Textura {String(index + 1).padStart(2, '0')}</span>
          <h4 className="mt-3 break-words font-heading text-xl leading-tight text-primary">{spanish}</h4>
          <p className="mt-2 break-words font-paragraph text-sm text-primary/65">Referencia: {original}</p>
        </div>)}
      </div>
      <p className="mt-6 max-w-3xl rounded-xl border border-primary/15 bg-primary/[0.035] p-5 font-paragraph text-sm leading-relaxed text-primary/75">“Deep 曲” y “New NW” se conservan tal como aparecen en la referencia original porque su nombre comercial necesita confirmación. “New Curly” y “Deep Body” también se mantienen con su nombre original.</p>
      <div className="mt-6 flex flex-wrap gap-5 text-sm text-primary"><a href="#knowledge" className="underline underline-offset-4">Volver a Knowledge ↑</a></div>
    </article>
  );
}
