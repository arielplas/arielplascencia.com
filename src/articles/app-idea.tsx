import type { Article } from './types'

/**
 * Both languages aim at the sentence people type word for word: "i have an app idea but no
 * programming skills" / "tengo una idea para una app pero no sé programar", plus "where do I
 * start", "how do I protect it" and "how to find a developer to build an app".
 */
export const appIdea: Article = {
  id: 'appIdea',
  service: 0,
  published: '2026-12-02',
  text: {
    en: {
      title: 'I have an app idea but no programming skills. Where do I start?',
      metaTitle: 'App idea but no programming skills? Where to start',
      description:
        'You don’t need to code or a technical cofounder to start. What to do first, the five ways to get an app built, and how to choose who builds it.',
      tag: 'For founders',
      body: (
        <>
          <p className="lede">
            You start by not building. Write the problem in one sentence, find ten people who have
            it, and cut the idea down to the one thing it must do. Then pick how to build it: a
            no-code tool, an AI app builder, a freelance engineer, an agency or a cofounder. I build
            apps for people in exactly this spot, and this is the order I’d do it in.
          </p>

          <h2>1. Write the problem, not the app</h2>
          <p>
            “An app for gyms” is a category. “Small gym owners lose members because nobody notices
            when someone stops showing up” is a problem. The second one tells you who to talk to,
            what to build first and how you’ll know it worked.
          </p>
          <p>
            Fill in this sentence: <strong>who</strong> struggles with <strong>what</strong>, and
            today they get by with <strong>how</strong>. If you can’t fill in the last part, find
            out before anything else. The way people cope today, a spreadsheet, a WhatsApp group, a
            notebook, is your real competitor.
          </p>

          <h2>2. Talk to ten people who have the problem</h2>
          <p>
            Not friends, not family. People who live with the problem. Ask what they did the last
            time it happened, what it cost them and what they have tried. Don’t pitch. If you
            describe your app and ask “would you use this?”, people tend to say yes to be polite.
          </p>
          <p>
            Listen for two things: the same complaint in almost the same words, and people already
            spending money or time to work around it. If you hear neither, you just saved yourself
            the cost of an app.
          </p>

          <h2>3. Cut it to one job</h2>
          <p>
            The first version does one thing well for one kind of person. That is an MVP, a minimum
            viable product, and it is smaller than you think. For a first version, I’d plan for:
          </p>
          <ul>
            <li>One main flow, from opening the app to getting the result.</li>
            <li>Accounts and login, if people have their own data.</li>
            <li>Payments, if you plan to charge. Charging is the real test of an idea.</li>
            <li>Analytics, so you can see where people drop off.</li>
          </ul>
          <p>
            Everything else waits: the admin panel, the second platform, notifications, the AI
            assistant. Don’t skip the analytics, though. On Centavos, my own app, one fix moved
            activation from 25% to 43%. You can’t see a change like that without measuring it.
          </p>

          <h2>4. Choose how to build it</h2>
          <p>There are five real options. None is wrong. They fit different moments.</p>

          <h3>A no-code tool</h3>
          <p>
            Builders like Bubble, Glide or Adalo let you assemble an app from ready-made blocks.
            Good for testing an idea with real users quickly, and for internal tools. The limits
            show up when you need something the blocks don’t cover, or when you want to move
            somewhere else and find that, on some of these platforms, you can’t take the app with
            you.
          </p>

          <h3>An AI app builder</h3>
          <p>
            Tools like Lovable, Bolt, v0 or Replit write an app from a description. They are
            impressive for a prototype you can click through, and that is what I’d use them for:
            something to put in front of those ten people. The hard part comes later: payments,
            login, security, data that must not get lost, app store releases. That is where it helps
            to have someone who understands what the code is doing.
          </p>

          <h3>A freelance engineer</h3>
          <p>
            One person builds the whole thing. It is more direct than an agency: the person you talk
            to is the person writing the code. The risk is choosing wrong, so look for someone who
            has launched complete products, not only pieces of them. This is the work I do.
          </p>

          <h3>An agency</h3>
          <p>
            A team with a designer, developers and a project manager. It makes sense for a large,
            well-defined build with a budget to match. You pay for the coordination, and you may
            talk to an account manager rather than to the people building.
          </p>

          <h3>A technical cofounder</h3>
          <p>
            Someone who builds in exchange for a share of the company. The right call when the
            technology is the business and you want a partner for years. It can also be the slowest
            route, because first you have to find the right person, and you give up part of the
            company before you know whether the idea works.
          </p>
          <p>
            A path that works well: prototype with a no-code or AI tool, show it to users, then hire
            an engineer to build the real version once you know what it has to do.
          </p>

          <h2>5. What to bring to a developer</h2>
          <p>A good first conversation doesn’t need a 40-page document. Bring:</p>
          <ul>
            <li>The problem sentence from step 1.</li>
            <li>Who it is for, and what you learned from talking to them.</li>
            <li>The main flow, sketched on paper. Three or four screens.</li>
            <li>Two or three apps you like, and what you like about each.</li>
            <li>Your deadline and a budget range, even a rough one.</li>
            <li>
              What “launched” means to you: in the app stores, live on the web, ten paying
              customers.
            </li>
          </ul>
          <p>
            With that, an engineer can tell you what is realistic and send a written scope and a
            quote.
          </p>

          <h2>How to tell if a developer is the right one</h2>
          <ul>
            <li>
              <strong>They have shipped something whole.</strong> A live product with real users
              beats a folder of screenshots.
            </li>
            <li>
              <strong>They ask about your users before they talk about technology.</strong>
            </li>
            <li>
              <strong>They push back and cut scope.</strong> Someone who says yes to everything is a
              risk.
            </li>
            <li>
              <strong>You own everything.</strong> The code, the accounts, the domain, the app store
              listing. In writing.
            </li>
            <li>
              <strong>The quote says what is included and what isn’t.</strong> Including what
              happens after launch.
            </li>
          </ul>

          <h2>“What if someone steals my idea?”</h2>
          <p>
            It is a common worry. Ideas are cheap; the work is in building, launching and finding
            users. What you should protect is ownership: a contract that says the code and
            everything built for you is yours, and accounts opened in your name. If your idea rests
            on something truly new, ask a lawyer. I’m an engineer, not one.
          </p>

          <h2>What drives the cost</h2>
          <p>
            I don’t publish prices. Every project is different, so I quote yours. In general, more
            to build costs more: each extra platform (web, iPhone, Android), payments, every outside
            system the app has to talk to and a highly polished design on day one all add work. One
            more reason to start with one job.
          </p>

          <h2>The usual mistakes</h2>
          <ul>
            <li>Building for six months before showing anyone.</li>
            <li>Launching on web, iPhone and Android at the same time.</li>
            <li>Choosing by the lowest quote.</li>
            <li>Launching without analytics, then guessing.</li>
            <li>Waiting for the perfect cofounder instead of testing the idea.</li>
          </ul>
          <p>
            You don’t need to learn to code. You need a clear problem, proof that people have it and
            someone who can ship. If you have the first two,{' '}
            <a href="#contact">tell me the problem</a>. I’ll send a scope and a quote.
          </p>
        </>
      ),
    },
    es: {
      title: 'Tengo una idea para una app pero no sé programar. ¿Por dónde empiezo?',
      metaTitle: 'Tengo una idea para una app pero no sé programar',
      description:
        'No necesitas programar ni un socio técnico para empezar. Qué hacer primero, las cinco formas de construir una app y cómo elegir a quien la construya.',
      tag: 'Para fundadores',
      body: (
        <>
          <p className="lede">
            Empiezas por no construir. Escribe el problema en una frase, encuentra a diez personas
            que lo tengan y recorta la idea a lo único que tiene que hacer. Después eliges cómo
            construirla: una herramienta sin código, un creador de apps con IA, alguien freelance,
            una agencia o un socio técnico. Construyo apps para gente que está justo en este punto,
            y este es el orden en que lo haría.
          </p>

          <h2>1. Escribe el problema, no la app</h2>
          <p>
            “Una app para gimnasios” es una categoría. “Los gimnasios pequeños pierden socios porque
            nadie se da cuenta cuando alguien deja de ir” es un problema. El segundo te dice con
            quién hablar, qué construir primero y cómo sabrás si funcionó.
          </p>
          <p>
            Completa esta frase: <strong>quién</strong> batalla con <strong>qué</strong>, y hoy lo
            resuelve <strong>cómo</strong>. Si no puedes completar la última parte, averígualo antes
            que nada. La forma en que la gente se las arregla hoy, una hoja de cálculo, un grupo de
            WhatsApp, una libreta, es tu verdadera competencia.
          </p>

          <h2>2. Habla con diez personas que tengan el problema</h2>
          <p>
            Ni amistades ni familia. Gente que vive con el problema. Pregunta qué hicieron la última
            vez que les pasó, cuánto les costó y qué han intentado. No vendas. Si describes tu app y
            preguntas “¿la usarías?”, la gente tiende a decir que sí por cortesía.
          </p>
          <p>
            Pon atención a dos cosas: la misma queja con casi las mismas palabras, y gente que ya
            gasta dinero o tiempo en resolverlo a medias. Si no escuchas ninguna, te acabas de
            ahorrar lo que cuesta una app.
          </p>

          <h2>3. Recórtala a una sola tarea</h2>
          <p>
            La primera versión hace una cosa bien para un tipo de persona. Eso es un MVP, un
            producto mínimo viable, y es más pequeño de lo que crees. Para una primera versión, yo
            consideraría:
          </p>
          <ul>
            <li>Un flujo principal, desde abrir la app hasta obtener el resultado.</li>
            <li>Cuentas e inicio de sesión, si cada persona tiene sus propios datos.</li>
            <li>Pagos, si piensas cobrar. Cobrar es la verdadera prueba de una idea.</li>
            <li>Analítica, para ver en qué paso se va la gente.</li>
          </ul>
          <p>
            Todo lo demás espera: el panel de administración, la segunda plataforma, las
            notificaciones, el asistente con IA. La analítica no te la saltes. En Centavos, mi
            propia app, un solo cambio subió la activación de 25% a 43%. Un cambio así no se ve si
            no lo mides.
          </p>

          <h2>4. Elige cómo construirla</h2>
          <p>Hay cinco opciones reales. Ninguna está mal. Sirven para momentos distintos.</p>

          <h3>Una herramienta sin código</h3>
          <p>
            Plataformas como Bubble, Glide o Adalo te dejan armar una app con bloques ya hechos.
            Sirven para probar una idea rápido con usuarios reales, y para herramientas internas.
            Los límites aparecen cuando necesitas algo que los bloques no cubren, o cuando quieres
            irte a otro lado y descubres que, en algunas de estas plataformas, no te puedes llevar
            la app.
          </p>

          <h3>Un creador de apps con IA</h3>
          <p>
            Herramientas como Lovable, Bolt, v0 o Replit escriben una app a partir de una
            descripción. Impresionan para un prototipo navegable, y para eso las usaría: algo que
            ponerles enfrente a esas diez personas. Lo difícil viene después: pagos, inicio de
            sesión, seguridad, datos que no se pueden perder, publicar en las tiendas. Ahí es donde
            conviene tener a alguien que entienda lo que hace el código.
          </p>

          <h3>Alguien freelance</h3>
          <p>
            Una sola persona construye todo. Es más directo que una agencia: con quien hablas es
            quien escribe el código. El riesgo es elegir mal, así que busca a alguien que haya
            lanzado productos completos, no solo partes. Este es el trabajo que hago.
          </p>

          <h3>Una agencia</h3>
          <p>
            Un equipo con diseño, desarrollo y gestión de proyecto. Tiene sentido para un proyecto
            grande y bien definido, con un presupuesto a la medida. Pagas la coordinación, y puede
            que hables con alguien de cuentas y no con quienes construyen.
          </p>

          <h3>Un socio técnico</h3>
          <p>
            Alguien que construye a cambio de una parte de la empresa. Es lo correcto cuando la
            tecnología es el negocio y quieres un socio para muchos años. También puede ser el
            camino más lento, porque primero hay que encontrar a la persona indicada, y cedes parte
            de la empresa antes de saber si la idea funciona.
          </p>
          <p>
            Un camino que funciona bien: haz un prototipo con una herramienta sin código o con IA,
            muéstralo a usuarios, y contrata a alguien que construya la versión real cuando ya sepas
            qué tiene que hacer.
          </p>

          <h2>5. Qué llevarle a quien la va a construir</h2>
          <p>Una buena primera plática no necesita un documento de 40 páginas. Lleva:</p>
          <ul>
            <li>La frase del problema del paso 1.</li>
            <li>Para quién es, y qué aprendiste al hablar con esas personas.</li>
            <li>El flujo principal, dibujado en papel. Tres o cuatro pantallas.</li>
            <li>Dos o tres apps que te gusten, y qué te gusta de cada una.</li>
            <li>Tu fecha límite y un rango de presupuesto, aunque sea aproximado.</li>
            <li>
              Qué significa “lanzada” para ti: en las tiendas de apps, en vivo en la web, diez
              clientes que pagan.
            </li>
          </ul>
          <p>
            Con eso, quien desarrolla puede decirte qué es realista y mandarte un alcance por
            escrito y una cotización.
          </p>

          <h2>Cómo saber si es la persona indicada</h2>
          <ul>
            <li>
              <strong>Ha lanzado algo completo.</strong> Un producto en vivo con usuarios reales
              vale más que una carpeta de capturas de pantalla.
            </li>
            <li>
              <strong>Pregunta por tus usuarios antes de hablar de tecnología.</strong>
            </li>
            <li>
              <strong>Te cuestiona y recorta el alcance.</strong> Quien dice que sí a todo es un
              riesgo.
            </li>
            <li>
              <strong>Todo es tuyo.</strong> El código, las cuentas, el dominio, la ficha en las
              tiendas. Por escrito.
            </li>
            <li>
              <strong>La cotización dice qué incluye y qué no.</strong> También qué pasa después del
              lanzamiento.
            </li>
          </ul>

          <h2>“¿Y si me roban la idea?”</h2>
          <p>
            Es una preocupación común. Las ideas son baratas; el trabajo está en construir, lanzar y
            conseguir usuarios. Lo que sí debes proteger es la propiedad: un contrato que diga que
            el código y todo lo que se construya para ti es tuyo, y cuentas abiertas a tu nombre. Si
            tu idea depende de algo realmente novedoso, consulta a un abogado. Lo mío es la
            ingeniería, no el derecho.
          </p>

          <h2>De qué depende el costo</h2>
          <p>
            No publico precios. Cada proyecto es distinto, así que cotizo el tuyo. En general, más
            por construir cuesta más: cada plataforma extra (web, iPhone, Android), los pagos, cada
            sistema externo con el que la app se tiene que conectar y un diseño muy pulido desde el
            primer día suman trabajo. Una razón más para empezar con una sola tarea.
          </p>

          <h2>Los errores de siempre</h2>
          <ul>
            <li>Construir seis meses antes de enseñárselo a alguien.</li>
            <li>Lanzar en web, iPhone y Android al mismo tiempo.</li>
            <li>Elegir por la cotización más baja.</li>
            <li>Lanzar sin analítica, y luego adivinar.</li>
            <li>Esperar al socio perfecto en lugar de probar la idea.</li>
          </ul>
          <p>
            No necesitas aprender a programar. Necesitas un problema claro, pruebas de que la gente
            lo tiene y alguien que sepa lanzar. Si ya tienes las dos primeras,{' '}
            <a href="#contact">cuéntame el problema</a>. Te mando alcance y cotización.
          </p>
        </>
      ),
    },
  },
}
