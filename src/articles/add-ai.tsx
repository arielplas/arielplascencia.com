import { articlePath } from './slugs'
import type { Article } from './types'

/**
 * "how to add ai to my app", "how to integrate ai into an app", "how to add ai to my web app" /
 * "cómo integrar ia a mi página web", "integrar ia en mi web".
 */
export const addAi: Article = {
  id: 'addAi',
  service: 1,
  published: '2026-12-02',
  text: {
    en: {
      title: 'How to add AI to your app without rebuilding it',
      metaTitle: 'How to add AI to your app (without rebuilding it)',
      description:
        'You don’t train a model: you call one from your backend for one specific job. The four AI features that work, how they are wired and what to decide first.',
      tag: 'For product teams',
      body: (
        <>
          <p className="lede">
            You don’t train a model and you don’t rebuild your app. You pick one job where AI saves
            your users real effort, call a hosted model from your backend to do it, and wrap it in a
            normal interface with a manual way out. That is a feature, and it ships like any other.
          </p>

          <h2>Start with a job, not with “AI”</h2>
          <p>
            “We need AI in our product” is a common place to start, and a vague one. Before you add
            a chatbot in the corner that answers questions about your help pages, look for a chore
            your users already do by hand. That is where I’d start.
          </p>
          <p>
            Ask where your users type, copy, read or decide the same things over and over. That is
            your list of candidates.
          </p>

          <h2>Four kinds of AI feature that work</h2>

          <h3>1. Turn messy input into clean data</h3>
          <p>
            A photo, a PDF, an email or a voice note goes in; the fields of your form come out
            filled. This is the one I’d bet on first. Centavos, my personal-finance app, works this
            way: a user sends a photo of a receipt and the expense is saved, with no form. (There
            the reading happens in Claude, through an MCP server. More on that below.)
          </p>

          <h3>2. Let people ask instead of click</h3>
          <p>
            A text box where a user writes what they want (“Anota 35 en café”) and the product does
            it. It works when the actions are small and frequent: one sentence replaces five taps.
          </p>

          <h3>3. Write the first draft</h3>
          <p>
            Replies, descriptions, summaries, reports. The model drafts; the person edits and
            approves. Good when the blank page is the slow part.
          </p>

          <h3>4. Answer from your own content</h3>
          <p>
            Search that understands the question and answers from your documents, catalog or
            history, showing where the answer came from. Useful when you have a lot of content and
            people struggle to find things in it.
          </p>

          <h2>How it is wired</h2>
          <p>The plumbing is simpler than it sounds:</p>
          <ol>
            <li>
              Your app sends the input (text, image, file) to your own backend. Never straight to
              the AI provider: your API key stays on the server.
            </li>
            <li>
              The backend calls a hosted model, such as Claude, with instructions and the input, and
              asks for the answer in a fixed format.
            </li>
            <li>
              The backend checks the answer like any input it doesn’t trust: are the fields there,
              is the amount a number, is the date real.
            </li>
            <li>
              The result goes through the same code as a manual entry. Same validation, same
              permissions, same database.
            </li>
            <li>The user sees the result and can correct it.</li>
          </ol>
          <p>
            Step 4 is what keeps this from being a rebuild. The AI is a new way to fill in something
            your product already knows how to save.
          </p>

          <h2>What to decide before writing code</h2>
          <ul>
            <li>
              <strong>What happens when it is wrong.</strong> It will be, sometimes. Show the result
              before saving anything that matters, and keep the manual form one tap away.
            </li>
            <li>
              <strong>What it costs per use.</strong> You pay for usage, counted in tokens: the text
              and images that go in and the text that comes out. Estimate it per action and per user
              before launch, and set limits.
            </li>
            <li>
              <strong>How fast it has to feel.</strong> A few seconds is fine for reading a receipt
              and too slow for autocomplete. Showing the answer as it is written helps a lot.
            </li>
            <li>
              <strong>What data leaves your system.</strong> Check what your provider does with it,
              send only what the job needs and say so in your privacy policy.
            </li>
            <li>
              <strong>How you will know it works.</strong> Collect fifty real examples with the
              right answers and rerun them every time you change the instructions or the model.
              Without that, every change is a guess.
            </li>
          </ul>

          <h2>What not to build first</h2>
          <ul>
            <li>A general chatbot bolted onto the corner of the screen.</li>
            <li>
              Your own model, or a fine-tuned one. Try a hosted model with good instructions first.
            </li>
            <li>An agent that “does everything”. Start with one action that works every time.</li>
          </ul>

          <h2>Ship it like any other feature</h2>
          <p>
            Release it to a small group. Measure how many people try it, how many use it again and
            how often they correct the result. Keep the old way working. If people come back to it,
            you have a feature. If they don’t, you found out with one small project instead of a
            platform.
          </p>

          <h2>The other direction: your product inside the assistant</h2>
          <p>
            Everything above puts AI inside your product. You can also put your product inside the
            AI your users already have open: they tell Claude what they want, and it acts in your
            app. That is what an MCP server does, and it is how Centavos logs expenses from a chat.
            I wrote about{' '}
            <a href={articlePath('mcpServer', 'en')}>when an MCP server is worth building</a>.
          </p>
          <p>
            Have a product and a hunch about where AI fits?{' '}
            <a href="#contact">Tell me what your users do by hand</a>. I’ll send a scope and a
            quote.
          </p>
        </>
      ),
    },
    es: {
      title: 'Cómo integrar IA en tu app o página web sin rehacerla',
      metaTitle: 'Cómo integrar IA en tu app o página web',
      description:
        'No entrenas un modelo: llamas a uno desde tu backend para una tarea concreta. Las cuatro funciones con IA que sí sirven, cómo se conectan y qué decidir.',
      tag: 'Para equipos de producto',
      body: (
        <>
          <p className="lede">
            No entrenas un modelo ni rehaces tu app. Eliges una tarea en la que la IA les ahorre
            esfuerzo real a tus usuarios, llamas desde tu backend a un modelo ya hospedado para que
            la haga, y la envuelves en una interfaz normal con una salida manual. Eso es una función
            más, y se lanza como cualquier otra.
          </p>

          <h2>Empieza por una tarea, no por “la IA”</h2>
          <p>
            “Necesitamos IA en nuestro producto” es un punto de partida común, y vago. Antes de
            poner un chatbot en la esquina que responda preguntas sobre tus páginas de ayuda, busca
            una tarea que tus usuarios hoy hacen a mano. Por ahí empezaría yo.
          </p>
          <p>
            Pregúntate dónde tus usuarios escriben, copian, leen o deciden lo mismo una y otra vez.
            Esa es tu lista de candidatas.
          </p>

          <h2>Cuatro tipos de función con IA que sí sirven</h2>

          <h3>1. Convertir información desordenada en datos limpios</h3>
          <p>
            Entra una foto, un PDF, un correo o una nota de voz; salen llenos los campos de tu
            formulario. Es por la que yo apostaría primero. Así funciona Centavos, mi app de
            finanzas personales: alguien manda la foto de un ticket y el gasto queda guardado, sin
            formulario. (Ahí la lectura la hace Claude, a través de un servidor MCP. Más abajo te
            cuento.)
          </p>

          <h3>2. Pedir en lugar de dar clics</h3>
          <p>
            Una caja de texto donde el usuario escribe lo que quiere (“Anota 35 en café”) y el
            producto lo hace. Funciona cuando las acciones son pequeñas y frecuentes: una frase
            reemplaza cinco toques.
          </p>

          <h3>3. Escribir el primer borrador</h3>
          <p>
            Respuestas, descripciones, resúmenes, reportes. El modelo redacta; la persona edita y
            aprueba. Sirve cuando lo lento es la página en blanco.
          </p>

          <h3>4. Responder con tu propio contenido</h3>
          <p>
            Un buscador que entiende la pregunta y responde con tus documentos, tu catálogo o tu
            historial, mostrando de dónde salió la respuesta. Útil cuando tienes mucho contenido y a
            la gente le cuesta encontrar las cosas.
          </p>

          <h2>Cómo se conecta</h2>
          <p>Por dentro es más simple de lo que suena:</p>
          <ol>
            <li>
              Tu app manda la entrada (texto, imagen, archivo) a tu propio backend. Nunca directo al
              proveedor de IA: tu llave de API se queda en el servidor.
            </li>
            <li>
              El backend llama a un modelo hospedado, como Claude, con instrucciones y la entrada, y
              pide la respuesta en un formato fijo.
            </li>
            <li>
              El backend revisa la respuesta como cualquier dato en el que no confía: si están los
              campos, si el monto es un número, si la fecha existe.
            </li>
            <li>
              El resultado pasa por el mismo código que una captura manual. La misma validación, los
              mismos permisos, la misma base de datos.
            </li>
            <li>El usuario ve el resultado y puede corregirlo.</li>
          </ol>
          <p>
            El paso 4 es lo que evita rehacer todo. La IA es una forma nueva de llenar algo que tu
            producto ya sabe guardar.
          </p>

          <h2>Qué decidir antes de escribir código</h2>
          <ul>
            <li>
              <strong>Qué pasa cuando se equivoca.</strong> Va a pasar, a veces. Muestra el
              resultado antes de guardar cualquier cosa importante, y deja el formulario manual a un
              toque.
            </li>
            <li>
              <strong>Cuánto cuesta cada uso.</strong> Pagas por uso, contado en tokens: el texto y
              las imágenes que entran y el texto que sale. Estímalo por acción y por usuario antes
              de lanzar, y pon límites.
            </li>
            <li>
              <strong>Qué tan rápido se tiene que sentir.</strong> Unos segundos están bien para
              leer un ticket y son demasiado para un autocompletado. Mostrar la respuesta mientras
              se escribe ayuda mucho.
            </li>
            <li>
              <strong>Qué datos salen de tu sistema.</strong> Revisa qué hace tu proveedor con
              ellos, manda solo lo que la tarea necesita y dilo en tu aviso de privacidad.
            </li>
            <li>
              <strong>Cómo vas a saber que funciona.</strong> Junta cincuenta ejemplos reales con la
              respuesta correcta y vuelve a correrlos cada vez que cambies las instrucciones o el
              modelo. Sin eso, cada cambio es una adivinanza.
            </li>
          </ul>

          <h2>Qué no construir primero</h2>
          <ul>
            <li>Un chatbot general pegado en la esquina de la pantalla.</li>
            <li>
              Tu propio modelo, o uno reentrenado. Prueba primero un modelo hospedado con buenas
              instrucciones.
            </li>
            <li>Un agente que “hace todo”. Empieza con una acción que funcione todas las veces.</li>
          </ul>

          <h2>Lánzala como cualquier otra función</h2>
          <p>
            Libérala a un grupo pequeño. Mide cuánta gente la prueba, cuánta la vuelve a usar y qué
            tan seguido corrigen el resultado. Deja funcionando la forma anterior. Si la gente
            regresa a usarla, tienes una función. Si no, lo descubriste con un proyecto pequeño y no
            con una plataforma.
          </p>

          <h2>El otro sentido: tu producto dentro del asistente</h2>
          <p>
            Todo lo anterior mete IA en tu producto. También puedes meter tu producto en la IA que
            tus usuarios ya tienen abierta: le dicen a Claude lo que quieren, y Claude actúa en tu
            app. Eso hace un servidor MCP, y así es como Centavos registra gastos desde un chat.
            Escribí sobre{' '}
            <a href={articlePath('mcpServer', 'es')}>
              qué es un servidor MCP y cuándo vale la pena
            </a>
            .
          </p>
          <p>
            ¿Tienes un producto y una corazonada de dónde entra la IA?{' '}
            <a href="#contact">Cuéntame qué hacen a mano tus usuarios</a>. Te mando alcance y
            cotización.
          </p>
        </>
      ),
    },
  },
}
