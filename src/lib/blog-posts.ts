
import { Locale } from "@/i18n-config";

type PostContent = {
  title: string;
  description: string;
  category: string;
  content: string;
};

type Post = {
  slug: string;
  date: string;
  readingTime: number;
  image: string;
  content: Partial<Record<Locale, PostContent>>;
};

const posts: Post[] = [
  {
    slug: "optimizacion-rutas-transporte",
    date: "15 d'agost de 2024",
    readingTime: 5,
    image: "https://images.unsplash.com/photo-1547042555-a62bf78a48e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx0cmFuc3BvcnQlMjByb3V0ZXxlbnwwfHx8fDE3NjQxNjAxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: {
      ca: {
        title: "5 claus per a l'optimització de rutes en el transport de mercaderies",
        description: "Descobreix com la tecnologia i una planificació estratègica poden reduir costos i millorar l'eficiència dels teus enviaments.",
        category: "Logística",
        content: `
          <h2>Introducció a l'optimització de rutes</h2>
          <p>L'optimització de rutes és un component crític en la gestió logística moderna. No es tracta només de trobar el camí més curt, sinó de considerar una multitud de variables per aconseguir l'eficiència màxima. En aquest article, explorarem cinc claus fonamentals per dominar aquest procés.</p>
          <h3>1. Utilitza programari de planificació avançat</h3>
          <p>La tecnologia és la teva millor aliada. Les eines de planificació de rutes modernes utilitzen algoritmes complexos que tenen en compte el trànsit en temps real, les finestres de lliurament, la capacitat del vehicle i les restriccions de la carretera. Invertir en un bon programari pot generar un retorn significatiu en estalvi de combustible i temps.</p>
          <h3>2. Consolida els enviaments</h3>
          <p>Agrupar múltiples enviaments en menys vehicles (càrrega fraccionada o LTL) és una estratègia eficaç per reduir costos. Una bona planificació permet maximitzar la capacitat de cada camió, disminuint el nombre total de viatges i, per tant, l'impacte ambiental i els costos operatius.</p>
          <h3>3. Analitza dades històriques</h3>
          <p>Les teves operacions passades són una mina d'or d'informació. Analitza dades com temps de lliurament, retards habituals en certes zones o hores punta de trànsit. Aquesta anàlisi et permetrà anticipar problemes i dissenyar rutes més realistes i eficients.</p>
          <h3>4. Flexibilitat i adaptació en temps real</h3>
          <p>Una ruta planificada no ha de ser inflexible. Equipa els teus vehicles amb sistemes GPS que permetin la comunicació en temps real. Això fa possible desviar rutes per evitar embussos inesperats, accidents o tancaments de carreteres, minimitzant els retards.</p>
          <h3>5. Manteniment preventiu de la flota</h3>
          <p>Un vehicle avariat a mig camí és un dels majors enemics de l'optimització. Implementar un pla de manteniment preventiu rigorós per a tota la flota garanteix que els camions estiguin en condicions òptimes, reduint el risc d'avaries inesperades que poden desbaratar la planificació més acurada.</p>
          <p>En conclusió, l'optimització de rutes és un procés dinàmic que combina tecnologia, anàlisi de dades i una planificació estratègica. Aplicant aquestes claus, la teva empresa pot aconseguir una millora substancial en l'eficiència, la satisfacció del client i la rendibilitat.</p>
        `,
      },
      es: {
        title: "5 claves para la optimización de rutas en el transporte de mercancías",
        description: "Descubre cómo la tecnología y una planificación estratégica pueden reducir costes y mejorar la eficiencia de tus envíos.",
        category: "Logística",
        content: `
          <h2>Introducción a la optimización de rutas</h2>
          <p>La optimización de rutas es un componente crítico en la gestión logística moderna. No se trata solo de encontrar el camino más corto, sino de considerar una multitud de variables para lograr la máxima eficiencia. En este artículo, exploraremos cinco claves fundamentales para dominar este proceso.</p>
          <h3>1. Utiliza software de planificación avanzado</h3>
          <p>La tecnología es tu mejor aliada. Las herramientas de planificación de rutas modernas utilizan algoritmos complejos que tienen en cuenta el tráfico en tiempo real, las ventanas de entrega, la capacidad del vehículo y las restricciones de la carretera. Invertir en un buen software puede generar un retorno significativo en ahorro de combustible y tiempo.</p>
          <h3>2. Consolida los envíos</h3>
          <p>Agrupar múltiples envíos en menos vehículos (carga fraccionada o LTL) es una estrategia eficaz para reducir costes. Una buena planificación permite maximizar la capacidad de cada camión, disminuyendo el número total de viajes y, por tanto, el impacto ambiental y los costes operativos.</p>
          <h3>3. Analiza datos históricos</h3>
          <p>Tus operaciones pasadas son una mina de oro de información. Analiza datos como tiempos de entrega, retrasos habituales en ciertas zonas u horas punta de tráfico. Este análisis te permitirá anticipar problemas y diseñar rutas más realistas y eficientes.</p>
          <h3>4. Flexibilidad y adaptación en tiempo real</h3>
          <p>Una ruta planificada no tiene por qué ser inflexible. Equipa tus vehículos con sistemas GPS que permitan la comunicación en tiempo real. Esto hace posible desviar rutas para evitar atascos inesperados, accidentes o cierres de carreteras, minimizando los retrasos.</p>
          <h3>5. Mantenimiento preventivo de la flota</h3>
          <p>Un vehículo averiado a medio camino es uno de los mayores enemigos de la optimización. Implementar un plan de mantenimiento preventivo riguroso para toda la flota garantiza que los camiones estén en condiciones óptimas, reduciendo el riesgo de averías inesperadas que pueden desbaratar la planificación más cuidadosa.</p>
          <p>En conclusión, la optimización de rutas es un proceso dinámico que combina tecnología, análisis de datos y una planificación estratégica. Aplicando estas claves, tu empresa puede lograr una mejora sustancial en la eficiencia, la satisfacción del cliente y la rentabilidad.</p>
        `,
      },
    },
  },
  {
    slug: "transporte-frigorifico-cadena-frio",
    date: "01 d'agost de 2024",
    readingTime: 4,
    image: "https://images.unsplash.com/photo-1615903991953-ea3bd5654a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyZWZyaWdlcmF0ZWQlMjB0cnVja3xlbnwwfHx8fDE3NjQxMTY4NTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: {
      ca: {
        title: "La importància de la cadena de fred en el transport frigorífic",
        description: "Assegurar la integritat dels productes peribles és clau. Coneix els reptes i les millors pràctiques del transport a temperatura controlada.",
        category: "Consells",
        content: `
          <h2>Què és la cadena de fred?</h2>
          <p>La cadena de fred es refereix al control constant de la temperatura de productes peribles, des de la seva producció fins al seu consum. Trencar aquesta cadena, encara que sigui per un breu període, pot comprometre la seguretat, la qualitat i la vida útil dels productes.</p>
          <h3>Reptes del transport frigorífic</h3>
          <p>Mantenir una temperatura constant durant el transport per carretera enfronta diversos desafiaments: les condicions climàtiques externes, les obertures de portes durant la càrrega i descàrrega, i la possibilitat d'avaries en els equips de refrigeració.</p>
          <h3>Millors pràctiques per garantir la cadena de fred</h3>
          <ul>
            <li><strong>Pre-refredament del vehicle:</strong> Abans de carregar la mercaderia, el compartiment del camió ha d'assolir la temperatura requerida.</li>
            <li><strong>Monitoratge continu:</strong> L'ús de sensors i sistemes de registre de dades (dataloggers) és essencial per tenir un control de la temperatura en temps real i un historial del viatge.</li>
            <li><strong>Flux d'aire adequat:</strong> Una correcta estiba de la càrrega, deixant espais per a la circulació de l'aire fred, és crucial per mantenir una temperatura homogènia.</li>
            <li><strong>Personal format:</strong> Els conductors i operaris han de ser conscients de la importància de minimitzar les obertures de portes i actuar ràpidament davant qualsevol alarma de temperatura.</li>
          </ul>
          <p>A Transibèria Logistics, ens prenem molt seriosament la cadena de fred. La nostra flota de frigorífics està equipada amb la tecnologia més avançada i el nostro personal rep formació contínua per garantir que la teva mercaderia arribi sempre en perfectes condicions.</p>
        `,
      },
      es: {
        title: "La importancia de la cadena de frío en el transporte frigorífico",
        description: "Asegurar la integridad de los productos perecederos es clave. Conoce los retos y las mejores prácticas del transporte a temperatura controlada.",
        category: "Consejos",
        content: `
          <h2>¿Qué es la cadena de frío?</h2>
          <p>La cadena de frío se refiere al control constante de la temperatura de productos perecederos, desde su producción hasta su consumo. Romper esta cadena, aunque sea por un breve período, puede comprometer la seguridad, la calidad y la vida útil de los productos.</p>
          <h3>Retos del transporte frigorífico</h3>
          <p>Mantener una temperatura constante durante el transporte por carretera enfrenta varios desafíos: las condiciones climáticas externas, las aperturas de puertas durante la carga y descarga, y la posibilidad de averías en los equipos de refrigeración.</p>
          <h3>Mejores prácticas para garantizar la cadena de frío</h3>
          <ul>
            <li><strong>Pre-enfriamiento del vehículo:</strong> Antes de cargar la mercancía, el compartimento del camión debe alcanzar la temperatura requerida.</li>
            <li><strong>Monitorización continua:</strong> El uso de sensores y sistemas de registro de datos (dataloggers) es esencial para tener un control de la temperatura en tiempo real y un historial del viaje.</li>
            <li><strong>Flujo de aire adecuado:</strong> Una correcta estiba de la carga, dejando espacios para la circulación del aire frío, es crucial para mantener una temperatura homogénea.</li>
            <li><strong>Personal formado:</strong> Los conductores y operarios deben ser conscientes de la importancia de minimizar las aperturas de puertas y actuar rápidamente ante cualquier alarma de temperatura.</li>
          </ul>
          <p>En Transibèria Logistics, nos tomamos muy en serio la cadena de frío. Nuestra flota de frigoríficos está equipada con la tecnología más avanzada y nuestro personal recibe formación continua para garantizar que tu mercancía llegue siempre en perfectas condiciones.</p>
        `,
      },
    },
  },
    {
    slug: "normativa-adr-mercancias-peligrosas",
    date: "25 de juliol de 2024",
    readingTime: 6,
    image: "https://images.unsplash.com/photo-1613801292828-793537a13962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxoYXphcmRvdXMlMjBtYXRlcmlhbHMlMjB0cmFuc3BvcnR8ZW58MHx8fHwxNzY0MTE2ODk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    content: {
      ca: {
        title: "Guia bàsica de la normativa ADR per a mercaderies perilloses",
        description: "Entendre la normativa ADR és fonamental per transportar mercaderies perilloses de forma segura i legal. T'expliquem els punts clau.",
        category: "Normativa",
        content: `
          <h2>Què és l'ADR?</h2>
          <p>L'ADR (Acord Europeu sobre Transport Internacional de Mercaderies Perilloses per Carretera) és el marc normatiu que regula com s'han de transportar aquest tipus de substàncies per garantir la seguretat pública i protegir el medi ambient.</p>
          
          <h3>Classificació de les mercaderies perilloses</h3>
          <p>L'ADR classifica les mercaderies en diferents classes segons el risc que presenten:</p>
          <ul>
            <li><strong>Classe 1:</strong> Explosius</li>
            <li><strong>Classe 2:</strong> Gasos</li>
            <li><strong>Classe 3:</strong> Líquids inflamables</li>
            <li><strong>Classe 4:</strong> Sòlids inflamables</li>
            <li><strong>Classe 5:</strong> Substàncies comburents i peròxids orgànics</li>
            <li><strong>Classe 6:</strong> Substàncies tòxiques i infeccioses</li>
            <li><strong>Classe 7:</strong> Matèries radioactives</li>
            <li><strong>Classe 8:</strong> Substàncies corrosives</li>
            <li><strong>Classe 9:</strong> Matèries i objectes perillosos diversos</li>
          </ul>

          <h3>Obligacions de l'expedidor i el transportista</h3>
          <p>Tant qui envia la mercaderia com qui la transporta tenen responsabilitats clares. L'expedidor ha de classificar, embalar i etiquetar correctament la càrrega, a més de proporcionar la documentació necessària (la carta de port). El transportista, per la seva banda, ha d'assegurar-se que el vehicle és l'adequat, porta la senyalització correcta (panells taronja) i que el conductor té la formació ADR necessària.</p>
          
          <h3>El vehicle i l'equipament</h3>
          <p>Els vehicles que transporten ADR han de passar inspeccions tècniques específiques i portar un equipament de seguretat obligatori, que inclou extintors, calços per a les rodes, senyals d'advertiment i equips de protecció individual (EPI) per al conductor.</p>

          <p>El transport de mercaderies perilloses és una operació d'alta responsabilitat que requereix coneixement i rigor. Confiar en una empresa com Transibèria Logistics, amb experiència i certificació en ADR, és la millor garantia de seguretat i compliment normatiu.</p>
        `
      },
      es: {
        title: "Guía básica de la normativa ADR para mercancías peligrosas",
        description: "Entender la normativa ADR es fundamental para transportar mercancías peligrosas de forma segura y legal. Te explicamos los puntos clave.",
        category: "Normativa",
        content: `
          <h2>¿Qué es el ADR?</h2>
          <p>El ADR (Acuerdo Europeo sobre Transporte Internacional de Mercancías Peligrosas por Carretera) es el marco normativo que regula cómo se deben transportar este tipo de sustancias para garantizar la seguridad pública y proteger el medio ambiente.</p>
          
          <h3>Clasificación de las mercancías peligrosas</h3>
          <p>El ADR clasifica las mercancías en diferentes clases según el riesgo que presentan:</p>
          <ul>
            <li><strong>Clase 1:</strong> Explosivos</li>
            <li><strong>Clase 2:</strong> Gases</li>
            <li><strong>Clase 3:</strong> Líquidos inflamables</li>
            <li><strong>Clase 4:</strong> Sólidos inflamables</li>
            <li><strong>Clase 5:</strong> Sustancias comburentes y peróxidos orgánicos</li>
            <li><strong>Clase 6:</strong> Sustancias tóxicas e infecciosas</li>
            <li><strong>Clase 7:</strong> Materias radiactivas</li>
            <li><strong>Clase 8:</strong> Sustancias corrosivas</li>
            <li><strong>Clase 9:</strong> Materias y objetos peligrosos diversos</li>
          </ul>

          <h3>Obligaciones del expedidor y el transportista</h3>
          <p>Tanto quien envía la mercancía como quien la transporta tienen responsabilidades claras. El expedidor debe clasificar, embalar y etiquetar correctamente la carga, además de proporcionar la documentación necesaria (la carta de porte). El transportista, por su parte, debe asegurarse de que el vehículo es el adecuado, lleva la señalización correcta (paneles naranja) y que el conductor tiene la formación ADR necesaria.</p>
          
          <h3>El vehículo y el equipamiento</h3>
          <p>Los vehículos que transportan ADR deben pasar inspecciones técnicas específicas y llevar un equipamiento de seguridad obligatorio, que incluye extintores, calzos para las ruedas, señales de advertencia y equipos de protección individual (EPI) para el conductor.</p>

          <p>El transporte de mercancías peligrosas es una operación de alta responsabilidad que requiere conocimiento y rigor. Confiar en una empresa como Transibèria Logistics, con experiencia y certificación en ADR, es la mejor garantía de seguridad y cumplimiento normativo.</p>
        `
      },
    }
  }
];

export const rawPosts: Post[] = posts;

type MappedPost = {
    slug: string;
    date: string;
    readingTime: number;
    image: string;
    title: string;
    description: string;
    category: string;
    content: string;
}

function mapPost(post: Post, lang: Locale): MappedPost | undefined {
    const content = post.content[lang];
    if (!content) {
        return undefined;
    }
    return {
        slug: post.slug,
        date: post.date,
        readingTime: post.readingTime,
        image: post.image,
        ...content
    }
}

export function getPosts(lang: Locale): MappedPost[] {
  return posts.map(p => mapPost(p, lang)).filter((p): p is MappedPost => p !== undefined);
}

export function getPostBySlug(slug: string, lang: Locale): MappedPost | undefined {
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return undefined;
  }
  return mapPost(post, lang);
}

    
