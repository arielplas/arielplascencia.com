import { ExternalLink } from '../components/ExternalLink'
import { LOCALE_PATH, copy } from '../config/portfolio.config'
import { articlePath } from './slugs'
import type { Article } from './types'

const MCP_SITE = 'https://modelcontextprotocol.io/'

/**
 * English answers "should I build one?" ("mcp server for my app", "should i build my own mcp
 * server", "mcp server vs api"); Spanish answers "what is it?" ("qué es un servidor mcp y para
 * qué sirve"), which is what people search there.
 */
export const mcpServer: Article = {
  id: 'mcpServer',
  service: 1,
  published: '2026-12-02',
  text: {
    en: {
      title: 'Should you build an MCP server for your app?',
      metaTitle: 'Should you build an MCP server for your app?',
      description:
        'An MCP server lets Claude and other AI assistants use your app for your users. When it is worth building, when to skip it, and what it takes to ship one.',
      tag: 'For product teams',
      body: (
        <>
          <p className="lede">
            Build one if your users already work inside an AI assistant and your product has small,
            frequent actions they would rather say than click. Skip it if all you could offer is a
            read-only copy of a dashboard. I shipped one for my own app, and this is how I’d decide.
          </p>

          <h2>What an MCP server is, in plain words</h2>
          <p>
            MCP stands for{' '}
            <ExternalLink href={MCP_SITE} t={copy.en}>
              Model Context Protocol
            </ExternalLink>
            , an open standard that Anthropic published in late 2024. It is a common way for an AI
            assistant to use outside software. Your MCP server is the part you build: a small
            service that tells the assistant “here is what you can do in this product”, and then
            does it when asked.
          </p>
          <p>
            What it offers are called <strong>tools</strong>. A tool is one action with a name, a
            description written for the model and a list of inputs: “log an expense: amount,
            category, date”. The user talks normally. The assistant decides which tool fits, fills
            in the inputs and calls it. Your server runs the action as that user and answers back.
          </p>
          <p>
            Claude, ChatGPT, Cursor and VS Code all speak the protocol, so one server can work in
            all of them, though each app has its own setup and limits.
          </p>

          <h2>MCP server vs API: you need both</h2>
          <p>
            An API is for programmers. They read your docs, write code against your endpoints and
            ship an integration. An MCP server is the same door with a sign a model can read. Nobody
            writes integration code: the assistant reads the tool descriptions and works out the
            rest on the spot.
          </p>
          <p>
            So it does not replace your API. It sits on top of it, or on top of the same code your
            API calls. The difference is the shape. API endpoints follow your data: create a record,
            update a record, list records. Good tools follow what a person wants: “log this
            expense”, “how much have I spent on food this month?”. If your tools are just your
            endpoints with new names, the model has to chain several calls to do one simple thing,
            which makes mistakes more likely.
          </p>

          <h2>What it looks like in a real product</h2>
          <p>
            Centavos is a personal-finance app I designed, built and launched on my own. With the
            MCP server I wrote for it, a user types “Anota 35 en café” to Claude and it is saved. Or
            they send a photo of a receipt, Claude reads it, and the expense is logged. You can{' '}
            <a href={`${LOCALE_PATH.en}#work`}>watch that conversation play</a> on my home page.
          </p>
          <p>
            Nobody opened Centavos. That is the point: the product went to where the user already
            was. The tools cover what people ask for: log an expense, list expenses, get an
            overview, manage budgets and subscriptions.
          </p>

          <h2>When it is worth building</h2>
          <ul>
            <li>
              <strong>Your users already use an assistant every day.</strong> If they have Claude or
              ChatGPT open all day, meeting them there removes a step. If they don’t, you are
              building for an audience that isn’t in the room.
            </li>
            <li>
              <strong>Your product has small, frequent actions.</strong> Log, create, update, look
              something up. Things a person would say in one sentence.
            </li>
            <li>
              <strong>The input is naturally words or a photo.</strong> Anything a user would rather
              describe than fill out in a form.
            </li>
            <li>
              <strong>You already know who the user is.</strong> You have accounts and login, so the
              assistant can act as one specific person and touch only their data.
            </li>
            <li>
              <strong>The action is safe to do from a sentence.</strong> Adding a row is easy to
              undo. Sending money is not.
            </li>
          </ul>

          <h2>When to skip it</h2>
          <ul>
            <li>
              <strong>You would only expose reading.</strong> “Show me my dashboard, but in chat” is
              a demo. People come back for things that get done.
            </li>
            <li>
              <strong>Your product is something people look at more than act in.</strong> A design
              canvas or a video library doesn’t fit in a sentence.
            </li>
            <li>
              <strong>Your backend is still a mess.</strong> The tools sit on top of it. Fix the
              foundation first.
            </li>
            <li>
              <strong>You are counting on it to bring new users.</strong> Treat it as a better way
              in for the users you have. Whether assistants will send you new ones is still an open
              question.
            </li>
          </ul>

          <h2>What it takes to ship one</h2>
          <ol>
            <li>
              <strong>Pick the tools.</strong> Start with a handful, named after what users ask for,
              not after your database tables.
            </li>
            <li>
              <strong>Write the descriptions for the model.</strong> The description is the
              interface. It says when to use the tool, what each input means and what comes back.
              Nothing matters more for how well the model uses the tool.
            </li>
            <li>
              <strong>Sign users in.</strong> A server on the internet should use OAuth: the user
              approves the connection once, and every call after that carries their identity. The
              assistant never sees a password, and your server uses that identity to limit each call
              to that user’s data.
            </li>
            <li>
              <strong>Put guardrails where mistakes cost something.</strong> Validate every input as
              if it came from a stranger. Make deletes and anything involving money ask for
              confirmation, and make a repeated call harmless.
            </li>
            <li>
              <strong>Return short, clear results.</strong> The model reads everything you send
              back, and long answers make it harder for it to find what matters. Send what the user
              needs to hear, and write errors that say what to try next.
            </li>
            <li>
              <strong>Host it and watch it.</strong> It is a normal web service. It needs logs, rate
              limits and a way to see which tools get called and which fail.
            </li>
            <li>
              <strong>Test it by talking.</strong> Unit tests check the code. It takes realistic
              conversations to show whether the model picks the right tool when the request is half
              a sentence with a typo in it.
            </li>
          </ol>
          <p>
            If your product already has a clean backend and login, the first version can be a small
            project, not a rebuild.
          </p>

          <h2>The short version</h2>
          <p>
            An MCP server is your product’s actions, reachable from the assistant your users already
            talk to. Build it when there are things worth doing with a sentence. Skip it when there
            aren’t. If what you want is AI inside your own screens, that is a different project:{' '}
            <a href={articlePath('addAi', 'en')}>how to add AI to your app</a>.
          </p>
          <p>
            Not sure your product qualifies? <a href="#contact">Tell me what it does</a>. I’ll send
            a scope and a quote.
          </p>
        </>
      ),
    },
    es: {
      title: 'Qué es un servidor MCP y para qué sirve (con un ejemplo real)',
      metaTitle: 'Qué es un servidor MCP y para qué sirve',
      description:
        'Un servidor MCP deja que Claude y otros asistentes de IA usen tu app por tus usuarios. Qué es, para qué sirve, cuándo conviene y qué se necesita.',
      tag: 'Para equipos de producto',
      body: (
        <>
          <p className="lede">
            Un servidor MCP es el puente que deja que un asistente de IA, como Claude, use tu app en
            nombre de tus usuarios: registrar, consultar o actualizar algo con una sola frase. Sirve
            cuando tus usuarios ya trabajan dentro de un asistente y tu producto tiene acciones
            pequeñas y frecuentes. Escribí uno para mi propia app, y aquí te explico qué es y cuándo
            vale la pena.
          </p>

          <h2>Qué es un servidor MCP, en palabras simples</h2>
          <p>
            MCP son las siglas de{' '}
            <ExternalLink href={MCP_SITE} t={copy.es}>
              Model Context Protocol
            </ExternalLink>
            , un estándar abierto que Anthropic publicó a finales de 2024. Es una forma común de que
            un asistente de IA use software externo. El servidor MCP es la parte que construyes tú:
            un servicio pequeño que le dice al asistente “esto es lo que puedes hacer en este
            producto”, y que lo hace cuando se lo piden.
          </p>
          <p>
            Lo que ofrece se llama <strong>herramientas</strong> (tools). Una herramienta es una
            acción con un nombre, una descripción escrita para el modelo y una lista de datos de
            entrada: “registrar un gasto: monto, categoría, fecha”. El usuario habla normal. El
            asistente decide qué herramienta toca, llena los datos y la llama. Tu servidor ejecuta
            la acción como ese usuario y responde.
          </p>
          <p>
            Claude, ChatGPT, Cursor y VS Code hablan el mismo protocolo, así que un mismo servidor
            puede funcionar en todos, aunque cada app tiene su propia configuración y sus límites.
          </p>

          <h2>Para qué sirve: un ejemplo real</h2>
          <p>
            Centavos es una app de finanzas personales que diseñé, construí y lancé por mi cuenta.
            Con el servidor MCP que le escribí, alguien le escribe a Claude “Anota 35 en café” y
            queda guardado. O manda la foto de un ticket, Claude la lee y el gasto queda registrado.
            Puedes <a href={`${LOCALE_PATH.es}#work`}>ver esa conversación</a> en mi página de
            inicio.
          </p>
          <p>
            Nadie abrió Centavos. Ese es el punto: el producto fue a donde el usuario ya estaba. Las
            herramientas cubren lo que la gente pide: registrar un gasto, ver los gastos, ver un
            resumen, manejar presupuestos y suscripciones.
          </p>

          <h2>Servidor MCP y API: no es lo mismo, y necesitas los dos</h2>
          <p>
            Una API es para programadores. Leen tu documentación, escriben código contra tus
            endpoints y publican una integración. Un servidor MCP es la misma puerta, con un letrero
            que un modelo puede leer. Nadie escribe código de integración: el asistente lee las
            descripciones de las herramientas y resuelve lo demás en el momento.
          </p>
          <p>
            Por eso no reemplaza a tu API. Va encima de ella, o encima del mismo código que tu API
            usa. La diferencia está en la forma. Los endpoints de una API siguen tus datos: crear un
            registro, actualizarlo, listarlos. Las buenas herramientas siguen lo que una persona
            quiere: “registra este gasto”, “¿cuánto llevo gastado en comida este mes?”. Si tus
            herramientas son tus endpoints con otro nombre, el modelo tiene que encadenar varias
            llamadas para hacer una cosa simple, y eso hace más probables los errores.
          </p>

          <h2>Cuándo conviene construir uno</h2>
          <ul>
            <li>
              <strong>Tus usuarios ya usan un asistente todos los días.</strong> Si tienen Claude o
              ChatGPT abierto todo el día, encontrarlos ahí les quita un paso. Si no, estás
              construyendo para un público que no está en la sala.
            </li>
            <li>
              <strong>Tu producto tiene acciones pequeñas y frecuentes.</strong> Registrar, crear,
              actualizar, consultar. Cosas que alguien diría en una frase.
            </li>
            <li>
              <strong>La entrada es naturalmente texto o una foto.</strong> Todo lo que un usuario
              prefiere describir antes que capturar en un formulario.
            </li>
            <li>
              <strong>Ya sabes quién es el usuario.</strong> Tienes cuentas e inicio de sesión, así
              que el asistente actúa como una persona específica y solo toca sus datos.
            </li>
            <li>
              <strong>La acción es segura para hacerse con una frase.</strong> Agregar un registro
              se deshace fácil. Mandar dinero, no.
            </li>
          </ul>

          <h2>Cuándo no vale la pena</h2>
          <ul>
            <li>
              <strong>Solo expondrías lectura.</strong> “Muéstrame mi tablero, pero en un chat” es
              una demo. La gente regresa por lo que se resuelve.
            </li>
            <li>
              <strong>Tu producto es más para ver que para hacer.</strong> Un lienzo de diseño o una
              videoteca no caben en una frase.
            </li>
            <li>
              <strong>Tu backend sigue hecho un desorden.</strong> Las herramientas van encima de
              él. Primero arregla la base.
            </li>
            <li>
              <strong>Cuentas con que te traiga usuarios nuevos.</strong> Tómalo como una mejor
              entrada para los usuarios que ya tienes. Si los asistentes te van a mandar usuarios
              nuevos todavía está por verse.
            </li>
          </ul>

          <h2>Qué se necesita para lanzar uno</h2>
          <ol>
            <li>
              <strong>Elegir las herramientas.</strong> Empieza con unas pocas, nombradas como lo
              que piden los usuarios, no como las tablas de tu base de datos.
            </li>
            <li>
              <strong>Escribir las descripciones para el modelo.</strong> La descripción es la
              interfaz. Dice cuándo usar la herramienta, qué significa cada dato y qué regresa. Nada
              pesa más en qué tan bien usa el modelo la herramienta.
            </li>
            <li>
              <strong>Identificar a los usuarios.</strong> Un servidor en internet debería usar
              OAuth: el usuario aprueba la conexión una vez, y cada llamada lleva su identidad. El
              asistente nunca ve una contraseña, y tu servidor usa esa identidad para limitar cada
              llamada a los datos de ese usuario.
            </li>
            <li>
              <strong>Poner candados donde un error cuesta.</strong> Valida cada dato como si
              viniera de un extraño. Haz que borrar, y todo lo que mueva dinero, pida confirmación,
              y que repetir una llamada no cause daño.
            </li>
            <li>
              <strong>Responder corto y claro.</strong> El modelo lee todo lo que le regresas, y con
              respuestas largas le cuesta más encontrar lo importante. Manda lo que el usuario
              necesita escuchar, y escribe errores que digan qué intentar después.
            </li>
            <li>
              <strong>Hospedarlo y vigilarlo.</strong> Es un servicio web normal. Necesita logs,
              límites de uso y una forma de ver qué herramientas se llaman y cuáles fallan.
            </li>
            <li>
              <strong>Probarlo platicando.</strong> Las pruebas unitarias revisan el código. Hacen
              falta conversaciones realistas para ver si el modelo elige la herramienta correcta
              cuando la petición es media frase con una falta de ortografía.
            </li>
          </ol>
          <p>
            Si tu producto ya tiene un backend ordenado e inicio de sesión, la primera versión puede
            ser un proyecto pequeño, sin rehacer todo.
          </p>

          <h2>En resumen</h2>
          <p>
            Un servidor MCP son las acciones de tu producto, al alcance del asistente con el que tus
            usuarios ya platican. Constrúyelo cuando haya cosas que valga la pena hacer con una
            frase. Si no las hay, déjalo pasar. Y si lo que quieres es IA dentro de tus propias
            pantallas, ese es otro proyecto:{' '}
            <a href={articlePath('addAi', 'es')}>cómo integrar IA en tu app</a>.
          </p>
          <p>
            ¿No sabes si tu producto califica? <a href="#contact">Cuéntame qué hace</a>. Te mando
            alcance y cotización.
          </p>
        </>
      ),
    },
  },
}
