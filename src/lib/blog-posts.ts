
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
  content: Record<Locale, PostContent>;
};

const posts: Post[] = [
  {
    slug: "transformacion-digital-logistica",
    date: "10 de setembre de 2024",
    readingTime: 5,
    image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxsb2dpc3RpY3MlMjB0ZWNobm9sb2d5fGVufDB8fHx8MTc2NDE1OTk1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    content: {
      ca: {
        title: "La Transformació Digital en la Logística: Més Enllà del Transport",
        description: "Explorem com tecnologies com la IA, l'IoT i el blockchain estan revolucionant la gestió de la cadena de subministrament.",
        category: "Tecnologia",
        content: `
          <h2>Una nova era per a la logística</h2>
          <p>La transformació digital ha deixat de ser una opció per convertir-se en una necessitat imperiosa en el sector logístic. Les empreses que adopten noves tecnologies no només optimitzen les seves operacions, sinó que també guanyen una avantatge competitiva crucial en un mercat globalitzat.</p>
          <h3>Intel·ligència Artificial (IA) en la predicció de la demanda</h3>
          <p>Els algoritmes d'IA analitzen grans volums de dades històriques i de mercat per predir la demanda futura amb una precisió sense precedents. Això permet una millor planificació d'inventaris, reduint costos d'emmagatzematge i evitant trencaments d'estoc.</p>
          <h3>Internet de les Coses (IoT) per a una visibilitat total</h3>
          <p>Els sensors IoT instal·lats en vehicles, contenidors i fins i tot en els mateixos paquets ofereixen una visibilitat en temps real de tota la cadena de subministrament. Es pot monitorar la ubicació, la temperatura, la humitat i altres condicions, garantint la integritat de la mercaderia, especialment en el transport frigorífic.</p>
          <h3>Blockchain per a la seguretat i la transparència</h3>
          <p>La tecnologia blockchain crea un registre immutable i transparent de cada transacció i moviment dins de la cadena de subministrament. Això augmenta la seguretat, combat la falsificació i millora la confiança entre totes les parts implicades, des del productor fins al consumidor final.</p>
          <h3>L'automatització de magatzems</h3>
          <p>Robots autònoms (AMR) que organitzen l'estoc, sistemes de picking automatitzat i drons per a l'inventari estan transformant els magatzems en centres altament eficients. L'automatització redueix errors humans, accelera els processos i millora la seguretat laboral.</p>
          <p>En conclusió, la digitalització no és només implementar tecnologia, sinó reimaginar els processos logístics per ser més àgils, eficients i resilients. A Transibèria Logistics, estem compromesos amb la innovació per oferir el millor servei als nostres clients.</p>
        `,
      },
      es: {
        title: "La Transformación Digital en la Logística: Más Allá del Transporte",
        description: "Exploramos cómo tecnologías como la IA, el IoT y el blockchain están revolucionando la gestión de la cadena de suministro.",
        category: "Tecnología",
        content: `
          <h2>Una nueva era para la logística</h2>
          <p>La transformación digital ha dejado de ser una opción para convertirse en una necesidad imperiosa en el sector logístico. Las empresas que adoptan nuevas tecnologías no solo optimizan sus operaciones, sino que también ganan una ventaja competitiva crucial en un mercado globalizado.</p>
          <h3>Inteligencia Artificial (IA) en la predicción de la demanda</h3>
          <p>Los algoritmos de IA analizan grandes volúmenes de datos históricos y de mercado para predecir la demanda futura con una precisión sin precedentes. Esto permite una mejor planificación de inventarios, reduciendo costes de almacenaje y evitando roturas de stock.</p>
          <h3>Internet de las Cosas (IoT) para una visibilidad total</h3>
          <p>Los sensores IoT instalados en vehículos, contenedores e incluso en los propios paquetes ofrecen una visibilidad en tiempo real de toda la cadena de suministro. Se puede monitorizar la ubicación, la temperatura, la humedad y otras condiciones, garantizando la integridad de la mercancía, especialmente en el transporte frigorífico.</p>
          <h3>Blockchain para la seguridad y la transparencia</h3>
          <p>La tecnología blockchain crea un registro inmutable y transparente de cada transacción y movimiento dentro de la cadena de suministro. Esto aumenta la seguridad, combate la falsificación y mejora la confianza entre todas las partes implicadas, desde el productor hasta el consumidor final.</p>
          <h3>La automatización de almacenes</h3>
          <p>Robots autónomos (AMR) que organizan el stock, sistemas de picking automatizado y drones para el inventario están transformando los almacenes en centros altamente eficientes. La automatización reduce errores humanos, acelera los procesos y mejora la seguridad laboral.</p>
          <p>En conclusión, la digitalización no es solo implementar tecnología, sino reimaginar los procesos logísticos para ser más ágiles, eficientes y resilientes. En Transibèria Logistics, estamos comprometidos con la innovación para ofrecer el mejor servicio a nuestros clientes.</p>
        `,
      },
      en: {
        title: "The Digital Transformation in Logistics: Beyond Transportation",
        description: "We explore how technologies like AI, IoT, and blockchain are revolutionizing supply chain management.",
        category: "Technology",
        content: `
          <h2>A New Era for Logistics</h2>
          <p>Digital transformation is no longer an option but a critical necessity in the logistics sector. Companies that adopt new technologies not only optimize their operations but also gain a crucial competitive advantage in a globalized market.</p>
          <h3>Artificial Intelligence (AI) in Demand Forecasting</h3>
          <p>AI algorithms analyze large volumes of historical and market data to predict future demand with unprecedented accuracy. This allows for better inventory planning, reducing storage costs and preventing stockouts.</p>
          <h3>Internet of Things (IoT) for Total Visibility</h3>
          <p>IoT sensors installed in vehicles, containers, and even on the packages themselves offer real-time visibility of the entire supply chain. Location, temperature, humidity, and other conditions can be monitored, ensuring the integrity of the goods, especially in refrigerated transport.</p>
          <h3>Blockchain for Security and Transparency</h3>
          <p>Blockchain technology creates an immutable and transparent record of every transaction and movement within the supply chain. This increases security, combats counterfeiting, and enhances trust among all parties involved, from the producer to the end consumer.</p>
          <h3>Warehouse Automation</h3>
          <p>Autonomous Mobile Robots (AMRs) that organize stock, automated picking systems, and drones for inventory are transforming warehouses into highly efficient centers. Automation reduces human errors, speeds up processes, and improves workplace safety.</p>
          <p>In conclusion, digitalization is not just about implementing technology, but about reimagining logistics processes to be more agile, efficient, and resilient. At Transibèria Logistics, we are committed to innovation to offer the best service to our clients.</p>
        `,
      },
    },
  },
  {
    slug: "optimizacion-rutas-transporte",
    date: "15 d'agost de 2024",
    readingTime: 5,
    image: "https://images.unsplash.com/photo-1578574577315-3fbeb0ce9206?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyb3V0ZSUyMHBsYW5uaW5nJTIwbWFwfGVufDB8fHx8MTc2NDE2MDAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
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
      en: {
        title: "5 Keys to Route Optimization in Freight Transport",
        description: "Discover how technology and strategic planning can reduce costs and improve the efficiency of your shipments.",
        category: "Logistics",
        content: `
          <h2>Introduction to Route Optimization</h2>
          <p>Route optimization is a critical component in modern logistics management. It's not just about finding the shortest path, but considering a multitude of variables to achieve maximum efficiency. In this article, we will explore five fundamental keys to mastering this process.</p>
          <h3>1. Use Advanced Planning Software</h3>
          <p>Technology is your best ally. Modern route planning tools use complex algorithms that take into account real-time traffic, delivery windows, vehicle capacity, and road restrictions. Investing in good software can generate a significant return in fuel and time savings.</p>
          <h3>2. Consolidate Shipments</h3>
          <p>Grouping multiple shipments into fewer vehicles (Less-Than-Truckload or LTL) is an effective strategy to reduce costs. Good planning allows for maximizing the capacity of each truck, decreasing the total number of trips and, therefore, the environmental impact and operational costs.</p>
          <h3>3. Analyze Historical Data</h3>
          <p>Your past operations are a goldmine of information. Analyze data such as delivery times, common delays in certain areas, or traffic peak hours. This analysis will allow you to anticipate problems and design more realistic and efficient routes.</p>
          <h3>4. Real-Time Flexibility and Adaptation</h3>
          <p>A planned route does not have to be inflexible. Equip your vehicles with GPS systems that allow real-time communication. This makes it possible to divert routes to avoid unexpected traffic jams, accidents, or road closures, minimizing delays.</p>
          <h3>5. Preventive Fleet Maintenance</h3>
          <p>A broken-down vehicle midway is one of the biggest enemies of optimization. Implementing a rigorous preventive maintenance plan for the entire fleet ensures that trucks are in optimal condition, reducing the risk of unexpected breakdowns that can disrupt the most careful planning.</p>
          <p>In conclusion, route optimization is a dynamic process that combines technology, data analysis, and strategic planning. By applying these keys, your company can achieve a substantial improvement in efficiency, customer satisfaction, and profitability.</p>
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
      en: {
        title: "The Importance of the Cold Chain in Refrigerated Transport",
        description: "Ensuring the integrity of perishable products is key. Learn about the challenges and best practices of temperature-controlled transport.",
        category: "Tips",
        content: `
          <h2>What is the Cold Chain?</h2>
          <p>The cold chain refers to the constant control of the temperature of perishable products, from production to consumption. Breaking this chain, even for a brief period, can compromise the safety, quality, and shelf life of the products.</p>
          <h3>Challenges in Refrigerated Transport</h3>
          <p>Maintaining a constant temperature during road transport faces several challenges: external weather conditions, door openings during loading and unloading, and the possibility of refrigeration equipment failure.</p>
          <h3>Best Practices for Ensuring the Cold Chain</h3>
          <ul>
            <li><strong>Vehicle Pre-cooling:</strong> Before loading the goods, the truck's compartment must reach the required temperature.</li>
            <li><strong>Continuous Monitoring:</strong> The use of sensors and data logging systems (dataloggers) is essential for real-time temperature control and a travel history.</li>
            <li><strong>Proper Airflow:</strong> Correct stowage of the cargo, leaving space for cold air circulation, is crucial for maintaining a homogeneous temperature.</li>
            <li><strong>Trained Personnel:</strong> Drivers and operators must be aware of the importance of minimizing door openings and acting quickly in response to any temperature alarm.</li>
          </ul>
          <p>At Transibèria Logistics, we take the cold chain very seriously. Our fleet of refrigerated trucks is equipped with the most advanced technology, and our staff receives continuous training to ensure your merchandise always arrives in perfect condition.</p>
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
      en: {
        title: "Basic Guide to ADR Regulations for Dangerous Goods",
        description: "Understanding ADR regulations is essential for transporting dangerous goods safely and legally. We explain the key points.",
        category: "Regulations",
        content: `
          <h2>What is ADR?</h2>
          <p>The ADR (European Agreement concerning the International Carriage of Dangerous Goods by Road) is the regulatory framework that governs how these types of substances must be transported to ensure public safety and protect the environment.</p>
          
          <h3>Classification of Dangerous Goods</h3>
          <p>ADR classifies goods into different classes according to the risk they present:</p>
          <ul>
            <li><strong>Class 1:</strong> Explosives</li>
            <li><strong>Class 2:</strong> Gases</li>
            <li><strong>Class 3:</strong> Flammable liquids</li>
            <li><strong>Class 4:</strong> Flammable solids</li>
            <li><strong>Class 5:</strong> Oxidizing substances and organic peroxides</li>
            <li><strong>Class 6:</strong> Toxic and infectious substances</li>
            <li><strong>Class 7:</strong> Radioactive materials</li>
            <li><strong>Class 8:</strong> Corrosive substances</li>
            <li><strong>Class 9:</strong> Miscellaneous dangerous substances and articles</li>
          </ul>

          <h3>Obligations of the Consignor and the Carrier</h3>
          <p>Both the sender of the goods and the transporter have clear responsibilities. The consignor must correctly classify, pack, and label the cargo, as well as provide the necessary documentation (the consignment note). The carrier, in turn, must ensure that the vehicle is appropriate, has the correct signage (orange panels), and that the driver has the necessary ADR training.</p>
          
          <h3>The Vehicle and Equipment</h3>
          <p>Vehicles transporting ADR must pass specific technical inspections and carry mandatory safety equipment, including fire extinguishers, wheel chocks, warning signs, and personal protective equipment (PPE) for the driver.</p>

          <p>Transporting dangerous goods is a high-responsibility operation that requires knowledge and rigor. Trusting a company like Transibèria Logistics, with experience and ADR certification, is the best guarantee of safety and regulatory compliance.</p>
        `
      }
    }
  },
  {
    slug: "logistica-sostenible-futur-transport",
    date: "20 de setembre de 2024",
    readingTime: 5,
    image: "https://images.unsplash.com/photo-1621287636601-2a1834240905?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxlbGVjdHJpYyUyMHRydWNrfGVufDB8fHx8MTc2NDExNjk1NXww&ixlib=rb-4.1.0&q=80&w=1080",
    content: {
      ca: {
        title: "Logística Sostenible: El Futur Verd del Transport",
        description: "Com la indústria logística està adoptant pràctiques més ecològiques per reduir el seu impacte ambiental i avançar cap a un futur més verd.",
        category: "Sostenibilitat",
        content: `
          <h2>El camí cap a una logística verda</h2>
          <p>La sostenibilitat ha passat de ser una tendència a una necessitat estratègica per al sector del transport. Reduir la petjada de carboni no només és una responsabilitat ambiental, sinó també una demanda creixent per part dels consumidors i una via per a la innovació i l'eficiència.</p>
          <h3>Vehicles Elèctrics i Combustibles Alternatius</h3>
          <p>La transició cap a flotes de vehicles elèctrics o que utilitzen combustibles alternatius com l'hidrogen verd o el GNL (Gas Natural Liquat) és un pas fonamental. Aquests vehicles redueixen dràsticament les emissions de gasos d'efecte hivernacle i la contaminació acústica a les ciutats.</p>
          <h3>Optimització de Rutes i Càrregues</h3>
          <p>Com vam veure en un article anterior, l'optimització de rutes és clau. Planificar els trajectes més eficients i consolidar les càrregues per maximitzar la capacitat dels camions redueix el consum de combustible i el nombre de vehicles a la carretera.</p>
          <h3>L'Embalatge Ecològic (Packaging)</h3>
          <p>La sostenibilitat també arriba a l'embalatge. Utilitzar materials reciclats, reciclables o biodegradables i optimitzar la mida dels paquets per evitar l'ús innecessari de material i reduir el volum transportat, és una pràctica cada cop més estesa.</p>
          <h3>Economia Circular a la Logística</h3>
          <p>Implementar un model d'economia circular, conegut com a logística inversa, és una altra clau. Consisteix a gestionar eficientment la devolució de productes, la seva reparació, reciclatge o reutilització, tancant el cicle de vida del producte i minimitzant els residus.</p>
          <p>El futur de la logística serà verd, o no serà. A Transibèria Logistics estem compromesos a integrar pràctiques sostenibles en totes les nostres operacions, contribuint a un planeta més saludable per a les properes generacions.</p>
        `
      },
      es: {
        title: "Logística Sostenible: El Futuro Verde del Transporte",
        description: "Cómo la industria logística está adoptando prácticas más ecológicas para reducir su impacto ambiental y avanzar hacia un futuro más verde.",
        category: "Sostenibilidad",
        content: `
          <h2>El camino hacia una logística verde</h2>
          <p>La sostenibilidad ha pasado de ser una tendencia a una necesidad estratégica para el sector del transporte. Reducir la huella de carbono no solo es una responsabilidad ambiental, sino también una demanda creciente por parte de los consumidores y una vía para la innovación y la eficiencia.</p>
          <h3>Vehículos Eléctricos y Combustibles Alternativos</h3>
          <p>La transición hacia flotas de vehículos eléctricos o que utilizan combustibles alternativos como el hidrógeno verde o el GNL (Gas Natural Licuado) es un paso fundamental. Estos vehículos reducen drásticamente las emisiones de gases de efecto invernadero y la contaminación acústica en las ciudades.</p>
          <h3>Optimización de Rutas y Cargas</h3>
          <p>Como vimos en un artículo anterior, la optimización de rutas es clave. Planificar los trayectos más eficientes y consolidar las cargas para maximizar la capacidad de los camiones reduce el consumo de combustible y el número de vehículos en la carretera.</p>
          <h3>El Embalaje Ecológico (Packaging)</h3>
          <p>La sostenibilidad también llega al embalaje. Utilizar materiales reciclados, reciclables o biodegradables y optimizar el tamaño de los paquetes para evitar el uso innecesario de material y reducir el volumen transportado, es una práctica cada vez más extendida.</p>
          <h3>Economía Circular en la Logística</h3>
          <p>Implementar un modelo de economía circular, conocido como logística inversa, es otra clave. Consiste en gestionar eficientemente la devolución de productos, su reparación, reciclaje o reutilización, cerrando el ciclo de vida del producto y minimizando los residuos.</p>
          <p>El futuro de la logística será verde, o no será. En Transibèria Logistics estamos comprometidos a integrar prácticas sostenibles en todas nuestras operaciones, contribuyendo a un planeta más saludable para las próximas generaciones.</p>
        `
      },
      en: {
        title: "Sustainable Logistics: The Green Future of Transport",
        description: "How the logistics industry is adopting more environmentally friendly practices to reduce its environmental impact and move towards a greener future.",
        category: "Sustainability",
        content: `
          <h2>The Path to Green Logistics</h2>
          <p>Sustainability has evolved from a trend to a strategic necessity for the transport sector. Reducing the carbon footprint is not only an environmental responsibility but also a growing demand from consumers and a pathway to innovation and efficiency.</p>
          <h3>Electric Vehicles and Alternative Fuels</h3>
          <p>The transition to fleets of electric vehicles or those using alternative fuels such as green hydrogen or LNG (Liquefied Natural Gas) is a fundamental step. These vehicles drastically reduce greenhouse gas emissions and noise pollution in cities.</p>
          <h3>Route and Load Optimization</h3>
          <p>As we saw in a previous article, route optimization is key. Planning the most efficient routes and consolidating loads to maximize truck capacity reduces fuel consumption and the number of vehicles on the road.</p>
          <h3>Eco-friendly Packaging</h3>
          <p>Sustainability also extends to packaging. Using recycled, recyclable, or biodegradable materials and optimizing package sizes to avoid unnecessary material use and reduce transported volume is an increasingly common practice.</p>
          <h3>Circular Economy in Logistics</h3>
          <p>Implementing a circular economy model, known as reverse logistics, is another key. It involves efficiently managing product returns, their repair, recycling, or reuse, closing the product life cycle and minimizing waste.</p>
          <p>The future of logistics will be green, or it will not be. At Transibèria Logistics, we are committed to integrating sustainable practices into all our operations, contributing to a healthier planet for future generations.</p>
        `
      }
    }
  }
];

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

function mapPost(post: Post, lang: Locale): MappedPost {
    return {
        slug: post.slug,
        date: post.date,
        readingTime: post.readingTime,
        image: post.image,
        ...post.content[lang]
    }
}

export function getPosts(lang: Locale): MappedPost[] {
  return posts.map(p => mapPost(p, lang));
}

export function getPostBySlug(slug: string, lang: Locale): MappedPost | undefined {
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return undefined;
  }
  return mapPost(post, lang);
}
