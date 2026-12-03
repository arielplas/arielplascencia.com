import type { Article } from './types'

/**
 * "what is a product engineer", "product engineer vs software engineer", "… vs full stack
 * engineer", "… vs product manager", "… vs design engineer", "founding engineer vs …" / "qué es un product engineer",
 * "qué hace un product engineer". It also explains the job title in the site's own <title>.
 */
export const productEngineer: Article = {
  id: 'productEngineer',
  service: 3,
  published: '2026-12-02',
  text: {
    en: {
      title: 'Product engineer vs software engineer: what’s the difference?',
      metaTitle: 'Product engineer vs software engineer: the difference',
      description:
        'A product engineer owns the outcome, not only the code: what gets built, how it ships and whether it worked. How the role differs and when to hire one.',
      tag: 'For hiring teams',
      body: (
        <>
          <p className="lede">
            A product engineer is a software engineer who answers for the result, not only for the
            code. They talk to users, decide what to build, build it across the whole stack, ship it
            and check the numbers afterwards. A software engineer can be excellent without doing any
            of that outside the code.
          </p>

          <h2>The difference, one line each</h2>
          <ul>
            <li>
              <strong>Software engineer:</strong> given a well-defined problem, builds a correct,
              maintainable solution.
            </li>
            <li>
              <strong>Product engineer:</strong> given a user’s problem, works out what to build,
              builds it and makes sure it worked.
            </li>
          </ul>
          <p>
            Same craft, different finish line. For one, the work is done when the code is merged.
            For the other, it is done when users are better off and the numbers say so.
          </p>

          <h2>What a product engineer does in a week</h2>
          <ul>
            <li>Reads support messages and usage data, or talks to users directly.</li>
            <li>Turns a vague request into a small scope that can ship.</li>
            <li>Makes the design decisions nobody specified.</li>
            <li>Builds the feature front to back: interface, API, database.</li>
            <li>Releases it and watches what happens.</li>
            <li>Cuts or changes what didn’t work.</li>
          </ul>

          <h2>Product engineer vs full-stack engineer</h2>
          <p>
            Full-stack says where someone can work: front end and back end. Product engineer says
            what they answer for. Most product engineers are full-stack, because owning a feature
            means touching all of it. Plenty of full-stack engineers are not product engineers: they
            can build any ticket, and would rather not decide what the ticket should be.
          </p>

          <h2>Product engineer vs product manager</h2>
          <p>
            A product manager decides what gets built and coordinates the people building it. A
            product engineer makes many of those decisions for their own work and then writes the
            code. On a small team, one product engineer can cover both jobs for a while. On a bigger
            one, they work with a product manager and take the small decisions off that person’s
            plate.
          </p>

          <h2>Product engineer vs design engineer</h2>
          <p>
            A design engineer specializes in the interface itself: they sit between design and front
            end and care about how every interaction looks, moves and feels. A product engineer
            cares about that too, as one part of getting the whole feature to work for the user,
            back end included. One goes deep on the surface; the other goes end to end.
          </p>

          <h2>Product engineer vs founding engineer</h2>
          <p>
            A founding engineer is one of the first engineers at a startup, usually with equity. It
            is a position, not a skill set. Founding engineers often work as product engineers,
            because an early startup may have nobody else to decide what to build.
          </p>

          <h2>When to hire a product engineer</h2>
          <ul>
            <li>You are early, and everyone has to cover more than their title.</li>
            <li>You don’t have a product manager and a designer for every team.</li>
            <li>You need features that move a number, not tickets closed.</li>
            <li>
              You are a founder without a technical team, and need one person to take an idea to
              launch.
            </li>
          </ul>
          <p>
            And when not to: when the hard part is deep and narrow. Database internals, low-level
            performance, security engineering, machine-learning research. Those need specialists.
          </p>

          <h2>How to spot one in an interview</h2>
          <ul>
            <li>They have shipped something end to end, ideally a product of their own.</li>
            <li>They describe past work by what changed for users, with numbers.</li>
            <li>Asked how they would build something, they first ask who it is for.</li>
            <li>They can tell you what they decided not to build, and why.</li>
          </ul>

          <h2>An example</h2>
          <p>
            Centavos is a personal-finance app I designed, built and launched on my own, and it has
            paying subscribers. The line I’d point to isn’t in the code. Activation was 25%. One fix
            took it to 43%. Spotting a number like that is product work; shipping the fix is
            engineering. A product engineer does both.
          </p>

          <h2>A note on the title</h2>
          <p>
            Outside software, “product engineer” is also a manufacturing title: the person who takes
            a physical product from design to production. If the job post mentions CAD or tooling,
            it is that one. This article is about the software kind.
          </p>
          <p>
            Looking for one? I’m a Senior Product Engineer with seven years of shipping product,
            open to contracts and full-time roles, working Pacific-time hours.{' '}
            <a href="#contact">Let’s talk</a>.
          </p>
        </>
      ),
    },
    es: {
      title: 'Qué es un product engineer y qué hace',
      metaTitle: 'Qué es un product engineer y qué hace',
      description:
        'Un product engineer responde por el resultado, no solo por el código: qué se construye, cómo se lanza y si funcionó. En qué se distingue y cuándo contratarlo.',
      tag: 'Para quien contrata',
      body: (
        <>
          <p className="lede">
            Un product engineer es alguien de ingeniería de software que responde por el resultado,
            no solo por el código. Habla con usuarios, decide qué construir, lo construye de punta a
            punta, lo lanza y después revisa los números. Se puede ser excelente en ingeniería de
            software sin hacer nada de eso fuera del código.
          </p>

          <h2>La diferencia, en una línea cada uno</h2>
          <ul>
            <li>
              <strong>Software engineer:</strong> ante un problema bien definido, construye una
              solución correcta y fácil de mantener.
            </li>
            <li>
              <strong>Product engineer:</strong> ante el problema de un usuario, define qué
              construir, lo construye y se asegura de que haya funcionado.
            </li>
          </ul>
          <p>
            El mismo oficio, con otra meta. Para uno, el trabajo termina cuando el código se
            integra. Para el otro, termina cuando a los usuarios les va mejor y los números lo
            confirman.
          </p>

          <h2>Qué hace un product engineer en una semana</h2>
          <ul>
            <li>Lee mensajes de soporte y datos de uso, o habla directo con usuarios.</li>
            <li>Convierte una petición vaga en un alcance pequeño que sí se puede lanzar.</li>
            <li>Toma las decisiones de diseño que nadie especificó.</li>
            <li>Construye la función completa: interfaz, API, base de datos.</li>
            <li>La lanza y observa qué pasa.</li>
            <li>Quita o cambia lo que no funcionó.</li>
          </ul>

          <h2>Product engineer y full-stack: no es lo mismo</h2>
          <p>
            Full-stack dice dónde puede trabajar alguien: frontend y backend. Product engineer dice
            por qué responde. La mayoría de los product engineers son full-stack, porque hacerse
            cargo de una función implica tocarla completa. Mucha gente full-stack no es product
            engineer: puede construir cualquier ticket, y prefiere no decidir qué debería decir el
            ticket.
          </p>

          <h2>Product engineer y product manager</h2>
          <p>
            Un product manager decide qué se construye y coordina a quienes lo construyen. Un
            product engineer toma muchas de esas decisiones para su propio trabajo y luego escribe
            el código. En un equipo pequeño, un product engineer puede cubrir los dos papeles por un
            tiempo. En uno más grande, trabaja junto al product manager y le quita de encima las
            decisiones pequeñas.
          </p>

          <h2>Product engineer y design engineer</h2>
          <p>
            Un design engineer se especializa en la interfaz: está entre diseño y frontend, y cuida
            cómo se ve, se mueve y se siente cada interacción. A un product engineer también le
            importa, como una parte de lograr que la función completa le sirva al usuario, backend
            incluido. Uno profundiza en la superficie; el otro va de punta a punta.
          </p>

          <h2>Product engineer y founding engineer</h2>
          <p>
            Founding engineer es una de las primeras personas de ingeniería en una startup,
            normalmente con acciones. Es un puesto, no un conjunto de habilidades. A menudo trabajan
            como product engineers, porque en una startup que empieza puede no haber nadie más que
            decida qué construir.
          </p>

          <h2>Cuándo contratar un product engineer</h2>
          <ul>
            <li>Vas empezando, y cada persona tiene que cubrir más de lo que dice su puesto.</li>
            <li>No tienes un product manager y alguien de diseño para cada equipo.</li>
            <li>Necesitas funciones que muevan un número, no tickets cerrados.</li>
            <li>
              Fundaste algo sin equipo técnico, y necesitas a una persona que lleve la idea hasta el
              lanzamiento.
            </li>
          </ul>
          <p>
            Y cuándo no: cuando lo difícil es profundo y muy específico. El interior de una base de
            datos, rendimiento de bajo nivel, ingeniería de seguridad, investigación en machine
            learning. Eso pide especialistas.
          </p>

          <h2>Cómo reconocer uno en una entrevista</h2>
          <ul>
            <li>Ha lanzado algo de principio a fin, de preferencia un producto propio.</li>
            <li>Describe su trabajo anterior por lo que cambió para los usuarios, con números.</li>
            <li>Cuando le preguntas cómo construiría algo, primero pregunta para quién es.</li>
            <li>Te puede decir qué decidió no construir, y por qué.</li>
          </ul>

          <h2>Un ejemplo</h2>
          <p>
            Centavos es una app de finanzas personales que diseñé, construí y lancé por mi cuenta, y
            tiene suscriptores que pagan. El dato que yo señalaría no está en el código. La
            activación era de 25%. Un solo cambio la llevó a 43%. Detectar un número así es trabajo
            de producto; lanzar el cambio es ingeniería. Un product engineer hace las dos cosas.
          </p>

          <h2>Una nota sobre el título</h2>
          <p>
            En México es común ver el puesto en inglés. Y fuera del software, “product engineer” o
            “ingeniero de producto” también es un puesto de manufactura: quien lleva un producto
            físico del diseño a la producción. Si la vacante habla de CAD o de herramentales, es
            ese. Este artículo es sobre el de software.
          </p>
          <p>
            ¿Buscas a alguien así? Soy Senior Product Engineer, con siete años lanzando producto, y
            trabajo por proyecto, por contrato o de tiempo completo, en remoto.{' '}
            <a href="#contact">Platiquemos</a>.
          </p>
        </>
      ),
    },
  },
}
