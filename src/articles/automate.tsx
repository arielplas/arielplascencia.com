import type { Article } from './types'

/**
 * "automate data entry with ai", "how to automate data entry", "ai to automate repetitive
 * tasks" / "automatizar tareas repetitivas con ia", "automatizar tareas administrativas con
 * ia", "automatizar captura de datos", "cómo implementar ia en mi negocio".
 */
export const automate: Article = {
  id: 'automate',
  service: 2,
  published: '2026-12-02',
  text: {
    en: {
      title: 'How to automate data entry and repetitive work with AI',
      metaTitle: 'How to automate data entry with AI: a practical guide',
      description:
        'AI reads emails, PDFs and photos and fills in your systems. Which tasks to automate first, the three ways to do it and how to keep mistakes out.',
      tag: 'For businesses',
      body: (
        <>
          <p className="lede">
            AI is good at two office chores: reading messy things (emails, PDFs, photos, chats) and
            turning them into clean rows, and writing first drafts. Automate the tasks that happen
            every week, follow the same steps and are easy to check. Keep a person approving
            anything that moves money or reaches a customer.
          </p>

          <h2>Find the task worth automating</h2>
          <p>
            Don’t start with the tool. Start with a week of your team’s work and look for tasks that
            pass four questions:
          </p>
          <ol>
            <li>Does it happen at least every week?</li>
            <li>Are the steps the same every time?</li>
            <li>Does the input arrive as text, a PDF, a photo or a spreadsheet?</li>
            <li>Is a mistake cheap to catch before it does damage?</li>
          </ol>
          <p>Four yeses make a strong candidate. The usual ones:</p>
          <ul>
            <li>
              Typing invoices, receipts or purchase orders into a spreadsheet or an accounting
              system.
            </li>
            <li>Copying orders or leads from email or WhatsApp into a CRM.</li>
            <li>Moving the same data between two systems that don’t talk to each other.</li>
            <li>Writing the weekly report from numbers that already exist.</li>
            <li>Answering the same ten customer questions.</li>
            <li>Preparing quotes from a template.</li>
          </ul>

          <h2>Three ways to do it, from simplest to most capable</h2>

          <h3>1. The AI you already have</h3>
          <p>
            ChatGPT, Claude, or the assistant built into your office suite. Paste the email, ask for
            the table. It needs nothing new and shows whether AI can read your documents at all. It
            still depends on a person doing the copying and pasting, so it saves minutes, not the
            task.
          </p>

          <h3>2. No-code automation</h3>
          <p>
            Tools like Zapier or Make connect your apps: “when an email with an attachment arrives,
            read it with AI and add a row to this sheet”. Good for simple flows between popular
            apps. It can get hard to maintain when the logic grows, the formats vary or the systems
            are your own.
          </p>

          <h3>3. A tool built for your process</h3>
          <p>
            Software made around how your team works: your documents, your rules, your systems. It
            makes sense when the volume is high, when mistakes are expensive, or when the data lives
            somewhere ready-made tools can’t reach. This is what I build.
          </p>

          <h2>How a custom tool works</h2>
          <ol>
            <li>
              <strong>Intake.</strong> Documents arrive where they already arrive: an inbox, a
              shared folder, an upload page, a WhatsApp number.
            </li>
            <li>
              <strong>Reading.</strong> A model pulls the fields you need into a fixed format:
              supplier, date, total, line items.
            </li>
            <li>
              <strong>Checking.</strong> Plain rules catch the obvious errors: do the lines add up
              to the total, is the date possible, does this supplier exist.
            </li>
            <li>
              <strong>Review.</strong> Anything that fails a check, or that looks doubtful, goes to
              a person on a simple screen: the document on one side, the fields on the other.
            </li>
            <li>
              <strong>Saving.</strong> Approved data goes into your system, with a record of where
              it came from.
            </li>
          </ol>
          <p>
            Step 4 is the one people try to skip. Don’t. The goal isn’t zero people. It is one
            person reviewing the exceptions instead of three people typing everything.
          </p>

          <h2>What makes it reliable</h2>
          <ul>
            <li>
              <strong>Test it on your real documents first.</strong> Take fifty old ones where you
              know the right answer and count how many come out right. That number tells you whether
              to go ahead.
            </li>
            <li>
              <strong>Keep a person on anything that pays, charges or goes to a customer.</strong>
            </li>
            <li>
              <strong>Log everything.</strong> What came in, what the AI read, who approved it.
            </li>
            <li>
              <strong>Start with one kind of document.</strong> Add the next when the first one is
              boring.
            </li>
          </ul>

          <h2>What it won’t do</h2>
          <ul>
            <li>Fix a broken process. Automating a mess gives you a faster mess.</li>
            <li>Make judgment calls. It reads and drafts; a person decides.</li>
            <li>Be right every time. Plan for the misses instead of hoping there are none.</li>
          </ul>

          <h2>Is it worth it?</h2>
          <p>
            Do the arithmetic before anyone writes code: the hours a week the task takes, times the
            people doing it, plus what its mistakes cost you. If the result is small, stop at the
            first option. If it is someone’s whole Monday, every Monday, a custom tool deserves a
            serious look.
          </p>

          <h2>The same idea, inside a product</h2>
          <p>
            Centavos, my personal-finance app, does this for individuals: a user sends a photo of a
            receipt and the expense is saved, with no typing. An invoice inbox for a business is the
            same pattern with more rules around it.
          </p>
          <p>
            <a href="#contact">Tell me which task eats your team’s week</a>. I’ll send a scope and a
            quote.
          </p>
        </>
      ),
    },
    es: {
      title: 'Cómo automatizar tareas repetitivas con IA en tu negocio',
      metaTitle: 'Cómo automatizar tareas repetitivas con IA en tu negocio',
      description:
        'La IA lee correos, PDF y fotos y captura los datos en tus sistemas. Qué tareas automatizar primero, las tres formas de hacerlo y cómo evitar errores.',
      tag: 'Para negocios',
      body: (
        <>
          <p className="lede">
            La IA es buena para dos tareas de oficina: leer cosas desordenadas (correos, PDF, fotos,
            chats) y convertirlas en datos limpios, y escribir primeros borradores. Automatiza las
            tareas que pasan cada semana, siguen los mismos pasos y son fáciles de revisar. Deja a
            una persona aprobando todo lo que mueva dinero o le llegue a un cliente.
          </p>

          <h2>Encuentra la tarea que vale la pena automatizar</h2>
          <p>
            No empieces por la herramienta. Empieza por una semana de trabajo de tu equipo y busca
            tareas que pasen cuatro preguntas:
          </p>
          <ol>
            <li>¿Pasa por lo menos cada semana?</li>
            <li>¿Los pasos son los mismos todas las veces?</li>
            <li>¿La información llega como texto, PDF, foto u hoja de cálculo?</li>
            <li>¿Un error se puede detectar barato, antes de que haga daño?</li>
          </ol>
          <p>Cuatro respuestas afirmativas hacen una buena candidata. Las de siempre:</p>
          <ul>
            <li>
              Capturar facturas, tickets u órdenes de compra en una hoja de cálculo o en un sistema
              contable.
            </li>
            <li>Pasar pedidos o prospectos del correo o de WhatsApp a un CRM.</li>
            <li>Mover los mismos datos entre dos sistemas que no se hablan.</li>
            <li>Escribir el reporte semanal con números que ya existen.</li>
            <li>Responder las mismas diez preguntas de clientes.</li>
            <li>Preparar cotizaciones a partir de una plantilla.</li>
          </ul>

          <h2>Tres formas de hacerlo, de la más simple a la más capaz</h2>

          <h3>1. La IA que ya tienes</h3>
          <p>
            ChatGPT, Claude, o el asistente que viene en tu paquete de oficina. Pegas el correo y
            pides la tabla. No necesitas nada nuevo, y comprueba si la IA puede leer tus documentos.
            Sigue dependiendo de que alguien copie y pegue, así que ahorra minutos, no la tarea.
          </p>

          <h3>2. Automatización sin código</h3>
          <p>
            Herramientas como Zapier o Make conectan tus aplicaciones: “cuando llegue un correo con
            un archivo adjunto, léelo con IA y agrega una fila a esta hoja”. Sirven para flujos
            simples entre aplicaciones populares. Pueden volverse difíciles de mantener cuando la
            lógica crece, los formatos cambian o los sistemas son tuyos.
          </p>

          <h3>3. Una herramienta hecha para tu proceso</h3>
          <p>
            Software hecho alrededor de cómo trabaja tu equipo: tus documentos, tus reglas, tus
            sistemas. Tiene sentido cuando el volumen es alto, cuando los errores salen caros, o
            cuando los datos viven donde las herramientas ya hechas no llegan. Esto es lo que
            construyo.
          </p>

          <h2>Cómo funciona una herramienta a la medida</h2>
          <ol>
            <li>
              <strong>Entrada.</strong> Los documentos llegan a donde ya llegan: un buzón de correo,
              una carpeta compartida, una página para subirlos, un número de WhatsApp.
            </li>
            <li>
              <strong>Lectura.</strong> Un modelo saca los campos que necesitas en un formato fijo:
              proveedor, fecha, total, conceptos.
            </li>
            <li>
              <strong>Verificación.</strong> Reglas simples atrapan los errores obvios: si los
              conceptos suman el total, si la fecha es posible, si ese proveedor existe.
            </li>
            <li>
              <strong>Revisión.</strong> Lo que no pasa una regla, o lo que se ve dudoso, le llega a
              una persona en una pantalla sencilla: el documento de un lado, los campos del otro.
            </li>
            <li>
              <strong>Guardado.</strong> Los datos aprobados entran a tu sistema, con el registro de
              dónde salieron.
            </li>
          </ol>
          <p>
            El paso 4 es el que la gente quiere saltarse. No lo hagas. La meta no es cero personas.
            Es una persona revisando las excepciones en lugar de tres capturando todo.
          </p>

          <h2>Qué la hace confiable</h2>
          <ul>
            <li>
              <strong>Pruébala primero con tus documentos reales.</strong> Toma cincuenta anteriores
              de los que conozcas la respuesta correcta y cuenta cuántos salen bien. Ese número te
              dice si seguir adelante.
            </li>
            <li>
              <strong>
                Deja a una persona en todo lo que pague, cobre o le llegue a un cliente.
              </strong>
            </li>
            <li>
              <strong>Registra todo.</strong> Qué entró, qué leyó la IA, quién lo aprobó.
            </li>
            <li>
              <strong>Empieza con un solo tipo de documento.</strong> Agrega el siguiente cuando el
              primero ya sea aburrido.
            </li>
          </ul>

          <h2>Lo que no va a hacer</h2>
          <ul>
            <li>Arreglar un proceso roto. Automatizar un desorden te da un desorden más rápido.</li>
            <li>Tomar decisiones de criterio. Lee y redacta; una persona decide.</li>
            <li>
              Acertar todas las veces. Planea para los errores en lugar de esperar que no haya.
            </li>
          </ul>

          <h2>¿Vale la pena?</h2>
          <p>
            Haz la cuenta antes de que alguien escriba código: las horas a la semana que toma la
            tarea, por la gente que la hace, más lo que te cuestan sus errores. Si el resultado es
            pequeño, quédate en la primera opción. Si es el lunes completo de alguien, todos los
            lunes, una herramienta a la medida merece una revisión seria.
          </p>

          <h2>La misma idea, dentro de un producto</h2>
          <p>
            Centavos, mi app de finanzas personales, hace esto para personas: alguien manda la foto
            de un ticket y el gasto queda guardado, sin capturar nada. Un buzón de facturas para un
            negocio es el mismo patrón, con más reglas alrededor.
          </p>
          <p>
            <a href="#contact">Cuéntame qué tarea se come la semana de tu equipo</a>. Te mando
            alcance y cotización.
          </p>
        </>
      ),
    },
  },
}
