"""Service landing-page content for R&A Concrete (data only).

Consumed by tools/build_local.py. Plain Unicode strings, no HTML.
See BRIEF.md in this folder for the rules this content follows.
"""

SERVICES = [
    # ------------------------------------------------------------------
    # Driveways
    # ------------------------------------------------------------------
    {
        "slug": "driveways",
        "es_slug": "entradas-de-autos",
        "photo": "build-2-base.jpg",
        "cities": ["dallas", "hiram", "powder-springs", "douglasville", "acworth", "kennesaw", "villa-rica", "cartersville"],
        "related": ["concrete-slabs", "stamped-colored-concrete", "sidewalks-walkways"],
        "en": {
            "name": "Concrete driveways",
            "title": "Concrete Driveways in Metro Atlanta | R&A Concrete",
            "description": "New concrete driveways, extensions and replacements for red clay and sloped lots in north-west metro Atlanta. Base, drainage, joints and finish done right.",
            "h1": "Concrete driveways built for Georgia clay and sloped lots",
            "lede": "A driveway carries the heaviest loads on your property and sits right where the water runs. R&A builds new driveways, extensions and replacements across north-west metro Atlanta, starting below the surface and working up.",
            "photo_alt": "Compacted gravel base spread inside wood forms on a slab job R&A built in Rome, GA",
            "sections": [
                {
                    "h2": "Why the base decides how a driveway ages",
                    "paras": [
                        "Most of the area west and north of Atlanta sits on red clay. Clay holds water, swells when it is wet and shrinks when it dries, and a slab poured straight onto it moves with every season. That is why a driveway starts with grading, removing soft or organic soil, and compacting what stays.",
                        "On top of that goes a compacted gravel base. It spreads the weight of a car or truck, lets water drain out from under the slab instead of sitting against it, and gives the concrete an even surface to cure on. Where the base is skimped, cracks and sunken sections tend to follow.",
                    ],
                },
                {
                    "h2": "Slope, drainage and where the water goes",
                    "paras": [
                        "Many lots in Paulding, Cobb, Douglas and Bartow counties slope toward or away from the street. A driveway has to be pitched so rain runs off it and away from the garage and the house, not into them. On steeper lots, the transitions at the top and bottom also matter, so a car does not scrape on the way in.",
                        "Summer thunderstorms dump a lot of water fast. We look at where runoff from the roof, the yard and the street will meet the new concrete, and plan the grade around it before any forms go in.",
                        "Extensions and replacements bring their own questions. A new section has to meet the old concrete or the garage floor at the right height, and the joint between them is planned so the two can move independently. Where the driveway meets the street, the apron often has its own rules, so that part is checked early.",
                    ],
                },
                {
                    "h2": "Thickness, reinforcement and joints",
                    "paras": [
                        "There is no single thickness or steel layout for every driveway. It depends on what will park and drive on it, the soil, and the size of the pour. Those choices are part of the scope we talk through, so you know what is going in and why.",
                        "Concrete shrinks as it cures and moves with temperature. Control joints, tooled or saw-cut at planned spacing, give that movement a place to go so cracks stay in the joints instead of wandering across the slab. Tree roots near the edge are another reason to plan the layout carefully, since roots can lift a slab over time.",
                    ],
                },
                {
                    "h2": "Finish, weather and cure",
                    "paras": [
                        "Most driveways get a broom finish: a light texture that gives tires and shoes grip in the rain. Stamped or colored concrete is also an option where you want a different look.",
                        "Pour days are set around the forecast. Summer heat speeds up drying at the surface, and a hard freeze can damage fresh concrete, so timing and curing care matter as much as the pour itself. We will tell you when it is safe to walk on and when to start driving on it for your pour.",
                    ],
                },
            ],
            "includes": [
                "New driveways",
                "Driveway extensions and parking pads",
                "Driveway replacements",
                "Broom, stamped or colored finishes",
                "Grading and gravel base preparation",
            ],
            "faqs": [
                {
                    "q": "What should I have ready before asking for a driveway estimate?",
                    "a": "Rough measurements or a sketch, photos of the area from a few angles, notes on what parks there, and anything you know about drainage problems. If there is existing concrete, a photo of its condition helps too.",
                },
                {
                    "q": "Do I need a permit for a new driveway?",
                    "a": "It depends on where you live. Inside city limits the city usually handles it; outside them it is generally the county. Driveway connections to a state route involve GDOT. Check with your jurisdiction, and ask us what we know about your location.",
                },
                {
                    "q": "Will my new driveway crack?",
                    "a": "Concrete can crack. A well-compacted base, good drainage, correct joint spacing and proper curing go a long way toward keeping cracks in the joints and keeping them minor.",
                },
            ],
        },
        "es": {
            "name": "Entradas de autos de concreto",
            "title": "Entradas de autos de concreto en Metro Atlanta | R&A Concrete",
            "description": "Entradas de autos nuevas, ampliaciones y reemplazos en suelo de arcilla roja y terrenos con pendiente al noroeste de Atlanta. Base, drenaje, juntas y acabado.",
            "h1": "Entradas de autos de concreto para la arcilla y las pendientes de Georgia",
            "lede": "La entrada de autos carga el mayor peso de su propiedad y está justo donde corre el agua. R&A construye entradas nuevas, ampliaciones y reemplazos en el noroeste del área metropolitana de Atlanta, empezando por lo que va debajo.",
            "photo_alt": "Base de grava compactada dentro de cimbras de madera en una losa que R&A construyó en Rome, GA",
            "sections": [
                {
                    "h2": "Por qué la base decide cómo envejece una entrada",
                    "paras": [
                        "Gran parte de la zona al oeste y al norte de Atlanta tiene suelo de arcilla roja. La arcilla retiene agua, se hincha cuando está mojada y se encoge cuando se seca, y una losa colada directamente sobre ella se mueve con cada estación. Por eso una entrada empieza con nivelación, retirando la tierra blanda u orgánica y compactando la que se queda.",
                        "Encima va una base de grava compactada. Reparte el peso de un auto o una camioneta, deja que el agua drene por debajo de la losa en vez de quedarse pegada a ella y le da al concreto una superficie pareja para curar. Cuando se ahorra en la base, suelen aparecer grietas y hundimientos.",
                    ],
                },
                {
                    "h2": "Pendiente, drenaje y hacia dónde va el agua",
                    "paras": [
                        "Muchos terrenos en los condados de Paulding, Cobb, Douglas y Bartow tienen pendiente hacia la calle o en sentido contrario. La entrada debe tener la inclinación necesaria para que la lluvia escurra lejos del garaje y de la casa, no hacia ellos. En terrenos más empinados también importan las transiciones arriba y abajo, para que el auto no raspe al entrar.",
                        "Las tormentas de verano dejan caer mucha agua en poco tiempo. Revisamos dónde se juntará el agua del techo, del jardín y de la calle con el concreto nuevo, y planeamos los niveles antes de poner la cimbra.",
                        "Las ampliaciones y los reemplazos traen sus propias preguntas. Una sección nueva debe unirse con el concreto viejo o con el piso del garaje a la altura correcta, y la junta entre ambos se planea para que cada parte se mueva por su lado. Donde la entrada se une con la calle, la rampa suele tener sus propias reglas, así que esa parte se revisa desde el principio.",
                    ],
                },
                {
                    "h2": "Grosor, refuerzo y juntas",
                    "paras": [
                        "No hay un grosor ni un armado de acero único para todas las entradas. Depende de lo que se va a estacionar y circular, del suelo y del tamaño del colado. Esas decisiones forman parte del alcance que platicamos con usted, para que sepa qué se va a poner y por qué.",
                        "El concreto se contrae al fraguar y se mueve con la temperatura. Las juntas de control, marcadas o cortadas con sierra a la distancia planeada, le dan un lugar a ese movimiento para que las grietas queden en las juntas y no crucen la losa. Las raíces de árboles cerca de la orilla son otra razón para planear bien el trazo, porque con el tiempo pueden levantar el concreto.",
                    ],
                },
                {
                    "h2": "Acabado, clima y fraguado",
                    "paras": [
                        "La mayoría de las entradas llevan acabado escobillado: una textura ligera que da agarre a llantas y zapatos cuando llueve. El concreto estampado o de color también es una opción si busca otra apariencia.",
                        "La fecha del colado se fija según el pronóstico. El calor del verano seca la superficie más rápido y una helada fuerte puede dañar el concreto fresco, así que el momento y el cuidado durante el fraguado importan tanto como el colado. Le diremos cuándo puede caminar sobre ella y cuándo empezar a manejar, según su colado.",
                    ],
                },
            ],
            "includes": [
                "Entradas de autos nuevas",
                "Ampliaciones y áreas de estacionamiento",
                "Reemplazo de entradas",
                "Acabado escobillado, estampado o de color",
                "Nivelación y base de grava",
            ],
            "faqs": [
                {
                    "q": "¿Qué debo tener listo antes de pedir un estimado para mi entrada?",
                    "a": "Medidas aproximadas o un croquis, fotos del área desde varios ángulos, qué vehículos se estacionan ahí y cualquier problema de drenaje que conozca. Si ya hay concreto, una foto de cómo está también ayuda.",
                },
                {
                    "q": "¿Necesito permiso para una entrada de autos nueva?",
                    "a": "Depende de dónde viva. Dentro de los límites de una ciudad normalmente lo maneja la ciudad; fuera de ellos, por lo general el condado. Las conexiones a una carretera estatal involucran a GDOT. Consulte con su jurisdicción y pregúntenos lo que sabemos de su ubicación.",
                },
                {
                    "q": "¿Mi entrada nueva se va a agrietar?",
                    "a": "El concreto puede agrietarse. Una base bien compactada, buen drenaje, la separación correcta de juntas y un buen fraguado ayudan mucho a que las grietas queden en las juntas y sean menores.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Patios
    # ------------------------------------------------------------------
    {
        "slug": "patios",
        "es_slug": "patios",
        "photo": "after-patio-finished.jpg",
        "cities": ["marietta", "kennesaw", "woodstock", "acworth", "powder-springs", "dallas", "douglasville", "hiram"],
        "related": ["stamped-colored-concrete", "retaining-walls-fire-pits", "hardscape-pavers"],
        "en": {
            "name": "Concrete patios",
            "title": "Concrete Patios in North-West Metro Atlanta | R&A",
            "description": "Backyard concrete patios, outdoor kitchen pads and patio extensions, sized for how you live and pitched to shed Georgia storms. Broom, stamped or colored.",
            "h1": "Concrete patios sized for the way you use your yard",
            "lede": "A patio should fit the table, the grill or the fire pit you actually plan to put on it, and it should stay dry and level through Georgia summers. R&A builds back patios, outdoor kitchen pads and extensions across north-west metro Atlanta.",
            "photo_alt": "Finished curved backyard concrete patio by R&A with a broom finish, clean curved edge and control joints",
            "sections": [
                {
                    "h2": "Start with how you will use it",
                    "paras": [
                        "Before talking about concrete, talk about furniture. A dining table with chairs pulled out, a grill with room to work around it, a path to the door, a spot for a fire pit: each one sets a minimum size. Laying it out with a hose or string on the ground is a simple way to see it before anything is built.",
                        "Shape is a choice too. Straight edges are simple and efficient, while a curved patio can follow a lawn line or soften a corner. Curves take more care in forming and in placing joints, but they can be built clean.",
                        "Think about sun and shade, too. A west-facing patio in a Georgia summer takes the full afternoon heat, and a lighter surface or a spot that catches shade from the house or trees can make it more usable. Leave room for where the steps from the back door land, and for walking around the furniture rather than squeezing past it. If an outdoor kitchen or a hot tub may come later, mention it now, since the slab under it may need to be planned differently.",
                    ],
                },
                {
                    "h2": "Grade and drainage off the back door",
                    "paras": [
                        "Most patios sit right against the house, so the slab has to be pitched away from it. Red clay drains slowly, and on sloped backyards the water coming down the hill needs somewhere to go besides under the patio or against the foundation.",
                        "That is why prep comes first: grading, removing soft soil, and a compacted gravel base that drains and supports the slab evenly. Where a patio steps down a slope, a retaining wall or sitting wall may be part of the plan.",
                    ],
                },
                {
                    "h2": "Steel, joints and the finish",
                    "paras": [
                        "Whether a patio gets reinforcement, and what kind, depends on its size, the soil and what will sit on it. When steel goes in, it is tied and held up off the base so it ends up inside the slab, not under it.",
                        "Control joints are planned before the pour so the slab has a place to move as it cures. On a curved patio they are laid out to follow the shape. A broom finish gives grip when the surface is wet; stamped or colored concrete gives the look of stone, slate or brick.",
                    ],
                },
                {
                    "h2": "Heat, storms and early care",
                    "paras": [
                        "Hot, humid afternoons pull water out of the surface quickly, and a passing thunderstorm can mark a fresh finish. Pours are scheduled around the forecast and can move if the weather would put the surface at risk.",
                        "New concrete keeps gaining strength for weeks. Keep heavy furniture and the grill off it until we say it is ready, and ask us about care for your patio in its first season.",
                    ],
                },
            ],
            "includes": [
                "Back patios",
                "Outdoor kitchen pads",
                "Patio extensions",
                "Curved and custom shapes",
                "Broom, stamped or colored finishes",
            ],
            "faqs": [
                {
                    "q": "How big should my patio be?",
                    "a": "Size it around what goes on it: a table with chairs pulled out, a grill with room to work, walking space to the door. Mark the shape on the ground and send us photos and rough measurements.",
                },
                {
                    "q": "Can you build a curved patio?",
                    "a": "Yes. Curved patios take more care in the forms and in joint layout, but they can be built with clean edges. Tell us the shape you have in mind.",
                },
                {
                    "q": "Can my patio connect to a fire pit or sitting wall?",
                    "a": "Yes. R&A also builds sitting walls, retaining walls and fire pits, so they can be planned with the patio from the start.",
                },
            ],
        },
        "es": {
            "name": "Patios de concreto",
            "title": "Patios de concreto al noroeste de Metro Atlanta | R&A",
            "description": "Patios traseros de concreto, bases para cocinas exteriores y ampliaciones, del tamaño de su uso y con pendiente para las tormentas. Escobillado o estampado.",
            "h1": "Patios de concreto del tamaño de cómo usa su jardín",
            "lede": "Un patio debe tener espacio para la mesa, el asador o la fogata que de verdad piensa poner, y mantenerse seco y nivelado durante los veranos de Georgia. R&A construye patios traseros, bases para cocinas exteriores y ampliaciones en el noroeste del área metropolitana de Atlanta.",
            "photo_alt": "Patio trasero curvo de concreto terminado por R&A, con acabado escobillado, orilla curva limpia y juntas de control",
            "sections": [
                {
                    "h2": "Empiece por cómo lo va a usar",
                    "paras": [
                        "Antes de hablar de concreto, hable de muebles. Una mesa con las sillas separadas, un asador con espacio para cocinar, un paso libre a la puerta, un lugar para la fogata: cada cosa marca un tamaño mínimo. Marcar la forma en el suelo con una manguera o un hilo es una manera sencilla de verlo antes de construir.",
                        "La forma también se elige. Las orillas rectas son simples y eficientes; un patio curvo puede seguir la línea del pasto o suavizar una esquina. Las curvas requieren más cuidado en la cimbra y en las juntas, pero se pueden hacer limpias.",
                        "Piense también en el sol y la sombra. Un patio orientado al oeste recibe todo el calor de la tarde en el verano de Georgia, y una superficie más clara o un lugar que reciba sombra de la casa o de los árboles puede hacerlo más útil. Deje espacio donde llegan los escalones de la puerta trasera y para caminar alrededor de los muebles sin apretarse. Si más adelante piensa poner una cocina exterior o un jacuzzi, dígalo desde ahora, porque la losa debajo puede necesitar otra planeación.",
                    ],
                },
                {
                    "h2": "Niveles y drenaje junto a la casa",
                    "paras": [
                        "La mayoría de los patios quedan pegados a la casa, así que la losa debe tener pendiente hacia afuera. La arcilla roja drena despacio, y en jardines con pendiente el agua que baja necesita una salida que no sea por debajo del patio ni contra los cimientos.",
                        "Por eso la preparación va primero: nivelación, retirar la tierra blanda y una base de grava compactada que drena y sostiene la losa de manera pareja. Cuando el patio baja por una pendiente, un muro de contención o un muro para sentarse puede ser parte del plan.",
                    ],
                },
                {
                    "h2": "Acero, juntas y acabado",
                    "paras": [
                        "Si el patio lleva refuerzo, y de qué tipo, depende del tamaño, del suelo y de lo que se va a poner encima. Cuando lleva acero, se amarra y se levanta de la base para que quede dentro de la losa, no debajo.",
                        "Las juntas de control se planean antes del colado para que la losa tenga dónde moverse mientras fragua. En un patio curvo se trazan siguiendo la forma. El acabado escobillado da agarre cuando la superficie está mojada; el concreto estampado o de color da la apariencia de piedra, pizarra o ladrillo.",
                    ],
                },
                {
                    "h2": "Calor, tormentas y los primeros cuidados",
                    "paras": [
                        "Las tardes calurosas y húmedas sacan rápido el agua de la superficie, y una tormenta pasajera puede marcar un acabado fresco. Los colados se programan según el pronóstico y pueden cambiar si el clima pone en riesgo la superficie.",
                        "El concreto nuevo sigue ganando resistencia durante semanas. No ponga muebles pesados ni el asador hasta que le digamos que está listo, y pregúntenos cómo cuidar su patio en su primera temporada.",
                    ],
                },
            ],
            "includes": [
                "Patios traseros",
                "Bases para cocinas exteriores",
                "Ampliaciones de patio",
                "Formas curvas y a la medida",
                "Acabado escobillado, estampado o de color",
            ],
            "faqs": [
                {
                    "q": "¿De qué tamaño debe ser mi patio?",
                    "a": "Calcúlelo según lo que va a poner: una mesa con las sillas separadas, un asador con espacio para cocinar y paso libre a la puerta. Marque la forma en el suelo y envíenos fotos y medidas aproximadas.",
                },
                {
                    "q": "¿Pueden hacer un patio curvo?",
                    "a": "Sí. Los patios curvos requieren más cuidado en la cimbra y en el trazo de juntas, pero se pueden hacer con orillas limpias. Cuéntenos la forma que tiene en mente.",
                },
                {
                    "q": "¿El patio puede ir junto a una fogata o un muro para sentarse?",
                    "a": "Sí. R&A también construye muros para sentarse, muros de contención y fogatas, así que se pueden planear junto con el patio desde el principio.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Sidewalks and walkways
    # ------------------------------------------------------------------
    {
        "slug": "sidewalks-walkways",
        "es_slug": "banquetas-y-caminos",
        "photo": "work-broom-patio.jpg",
        "cities": ["atlanta", "marietta", "kennesaw", "woodstock", "douglasville", "dallas", "rome"],
        "related": ["driveways", "patios", "stamped-colored-concrete"],
        "en": {
            "name": "Sidewalks and walkways",
            "title": "Concrete Sidewalks & Walkways in Metro Atlanta | R&A",
            "description": "Concrete front walks, side paths and sidewalks with clean edges, even transitions and a surface that sheds water, built for clay soil and roots near Atlanta.",
            "h1": "Concrete sidewalks and walkways with clean edges and even steps",
            "lede": "A walkway gets used every day, by everyone who comes to the door. R&A builds front walks, side-yard paths and sidewalks that drain, sit flush where they meet other surfaces, and hold their line on Georgia clay.",
            "photo_alt": "Broom-finished concrete patio by R&A, showing the broom texture also used on walks and sidewalks",
            "sections": [
                {
                    "h2": "Where the path goes and how wide",
                    "paras": [
                        "Start with the route people already take. A walk that ignores the natural path from the driveway to the door usually ends up with a worn strip of grass beside it. Width matters too: two people side by side, a stroller or a wheelbarrow all need more room than a single file path.",
                        "Side-yard runs often carry trash cans, mowers and garden carts, so they see more than foot traffic. Tell us what will move along the path and we can plan around it.",
                        "Before an estimate, walk the route and take a few photos from both ends, plus close-ups of any spot where the ground dips, water collects or roots show at the surface. If an old walk is being replaced, a photo of where it has cracked or lifted tells us a lot about what is happening underneath. Rough lengths are enough to start.",
                    ],
                },
                {
                    "h2": "Transitions, slope and water",
                    "paras": [
                        "The places where a walk meets the driveway, the porch or a step are where trip edges show up. Setting grades so those meet evenly is part of the layout, not an afterthought.",
                        "A walk needs a slight cross-slope so rain sheds off it instead of puddling. On sloped lots, a long walk may need steps or a gentler route. Red clay holds water, so a compacted gravel base under the walk helps it drain and keeps it from moving as the ground wets and dries.",
                    ],
                },
                {
                    "h2": "Tree roots and joints",
                    "paras": [
                        "Mature trees are part of what makes older neighborhoods around Marietta, Atlanta and Rome pleasant to walk through, and their roots are one of the most common reasons sidewalks lift and crack. Routing a new walk with roots in mind, and talking about which roots can and cannot be disturbed, is better than finding out a few years later.",
                        "Because walks are long and narrow, joint spacing matters. Control joints at regular intervals give the concrete a place to move as it shrinks and as temperatures change, so cracks stay straight and in the joints.",
                        "Where a walk crosses a low spot, it can also act like a small dam, holding water on the uphill side. Setting the walk at the right height, or giving water a way under or around it, keeps the yard and the walk from staying soggy after a storm.",
                    ],
                },
                {
                    "h2": "Finish and cure",
                    "paras": [
                        "A broom finish is the everyday standard for walks because it gives grip in the rain. Tooled edges keep the borders clean. Stamped or colored concrete can match a patio or give a front walk the look of stone or brick.",
                        "Hot afternoons and summer storms affect a fresh pour, and an occasional winter freeze can damage concrete that has not cured. Pours are timed to the forecast, and we will tell you when the walk is ready for foot traffic.",
                    ],
                },
            ],
            "includes": [
                "Front walks",
                "Side-yard paths",
                "Sidewalks",
                "Garden walks",
                "Broom, stamped or colored finishes",
            ],
            "faqs": [
                {
                    "q": "How wide should a front walk be?",
                    "a": "Wide enough for how it is used. If two people will walk side by side, or you move strollers, carts or cans along it, plan for more width than a single-file path. We can talk through options for your entry.",
                },
                {
                    "q": "What about the tree next to my walk?",
                    "a": "Roots are a common cause of lifted and cracked walks. Send photos showing the tree and the path; routing and layout can often be planned to give roots more room.",
                },
                {
                    "q": "Do I need a permit for a sidewalk by the street?",
                    "a": "Work near the street or in the right-of-way often has its own rules, which vary by city and county. Check with your city or county, and ask us what we know about your location.",
                },
            ],
        },
        "es": {
            "name": "Banquetas y caminos",
            "title": "Banquetas y caminos de concreto en Metro Atlanta | R&A",
            "description": "Caminos al frente, pasillos laterales y banquetas de concreto con orillas limpias y transiciones parejas, hechos para la arcilla y las raíces cerca de Atlanta.",
            "h1": "Banquetas y caminos de concreto con orillas limpias y transiciones parejas",
            "lede": "Un camino se usa todos los días, por todos los que llegan a su puerta. R&A construye caminos al frente, pasillos laterales y banquetas que drenan, quedan al ras donde se unen con otras superficies y mantienen su línea sobre la arcilla de Georgia.",
            "photo_alt": "Patio de concreto con acabado escobillado hecho por R&A, con la misma textura que se usa en caminos y banquetas",
            "sections": [
                {
                    "h2": "Por dónde va el camino y qué ancho lleva",
                    "paras": [
                        "Empiece por la ruta que la gente ya usa. Un camino que ignora el paso natural de la entrada de autos a la puerta casi siempre termina con una franja de pasto gastado al lado. El ancho también importa: dos personas lado a lado, una carriola o una carretilla necesitan más espacio que un paso de una sola persona.",
                        "Los pasillos laterales muchas veces llevan botes de basura, podadoras y carritos de jardín, así que reciben más que pasos. Díganos qué se va a mover por ahí y lo tomamos en cuenta.",
                        "Antes del estimado, recorra la ruta y tome algunas fotos desde ambos extremos, además de acercamientos de cualquier lugar donde el suelo se hunde, se junta el agua o se ven raíces. Si va a reemplazar un camino viejo, una foto de dónde se agrietó o se levantó nos dice mucho de lo que pasa debajo. Con medidas aproximadas de largo basta para empezar.",
                    ],
                },
                {
                    "h2": "Transiciones, pendiente y agua",
                    "paras": [
                        "Donde el camino se une con la entrada de autos, el porche o un escalón es donde aparecen los bordes que hacen tropezar. Fijar los niveles para que esas uniones queden parejas es parte del trazo, no un detalle de último momento.",
                        "Un camino necesita una ligera inclinación lateral para que la lluvia escurra en vez de encharcarse. En terrenos con pendiente, un camino largo puede necesitar escalones o una ruta más suave. La arcilla roja retiene agua, así que una base de grava compactada ayuda a drenar y evita que el camino se mueva cuando el suelo se moja y se seca.",
                    ],
                },
                {
                    "h2": "Raíces de árboles y juntas",
                    "paras": [
                        "Los árboles grandes son parte de lo que hace agradables las colonias más antiguas de Marietta, Atlanta y Rome, y sus raíces son una de las causas más comunes de banquetas levantadas y agrietadas. Trazar el camino pensando en las raíces, y hablar de cuáles se pueden tocar y cuáles no, es mejor que descubrirlo unos años después.",
                        "Como los caminos son largos y angostos, la separación de juntas importa. Las juntas de control a intervalos regulares le dan al concreto dónde moverse al contraerse y con los cambios de temperatura, para que las grietas queden rectas y dentro de las juntas.",
                        "Cuando un camino cruza una parte baja del terreno, puede funcionar como una pequeña presa que detiene el agua del lado de arriba. Poner el camino a la altura correcta, o darle al agua un paso por debajo o alrededor, evita que el jardín y el camino se queden encharcados después de una tormenta.",
                    ],
                },
                {
                    "h2": "Acabado y fraguado",
                    "paras": [
                        "El acabado escobillado es lo normal en caminos porque da agarre cuando llueve. Las orillas boleadas mantienen los bordes limpios. El concreto estampado o de color puede combinar con un patio o darle al camino de entrada la apariencia de piedra o ladrillo.",
                        "Las tardes calurosas y las tormentas de verano afectan un colado fresco, y una helada ocasional en invierno puede dañar el concreto que no ha fraguado. Los colados se programan según el pronóstico, y le diremos cuándo el camino está listo para caminar.",
                    ],
                },
            ],
            "includes": [
                "Caminos al frente",
                "Pasillos laterales",
                "Banquetas",
                "Senderos de jardín",
                "Acabado escobillado, estampado o de color",
            ],
            "faqs": [
                {
                    "q": "¿Qué ancho debe tener el camino de entrada?",
                    "a": "El suficiente para cómo se usa. Si van a caminar dos personas lado a lado, o pasa con carriolas, carritos o botes, conviene más ancho que un paso para una sola persona. Podemos ver las opciones para su entrada.",
                },
                {
                    "q": "¿Qué pasa con el árbol junto a mi camino?",
                    "a": "Las raíces son una causa común de caminos levantados y agrietados. Envíe fotos del árbol y del camino; muchas veces la ruta y el trazo se pueden planear para darles más espacio a las raíces.",
                },
                {
                    "q": "¿Necesito permiso para una banqueta junto a la calle?",
                    "a": "El trabajo junto a la calle o en el derecho de vía suele tener sus propias reglas, que cambian según la ciudad y el condado. Consulte con su ciudad o condado y pregúntenos lo que sabemos de su ubicación.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Concrete slabs
    # ------------------------------------------------------------------
    {
        "slug": "concrete-slabs",
        "es_slug": "losas-de-concreto",
        "photo": "job-rome-finish.jpg",
        "cities": ["rome", "cartersville", "rockmart", "aragon", "dallas", "villa-rica", "hiram", "acworth"],
        "related": ["driveways", "patios"],
        "en": {
            "name": "Concrete slabs",
            "title": "Concrete Slabs for Garages, Sheds & Shops | R&A",
            "description": "Concrete slabs for garages, sheds, workshops and equipment pads in metro Atlanta: forms, gravel base, vapor barrier and steel where needed, then the finish.",
            "h1": "Concrete slabs for garages, sheds, workshops and equipment",
            "lede": "A slab is a base for something else: a garage, a shed, a workshop, a piece of equipment. It has to be level, square and built for the load. R&A pours slabs for homes and businesses across north-west metro Atlanta, from Dallas to Rome.",
            "photo_alt": "R&A crew finishing a new concrete slab on a job in Rome, GA",
            "sections": [
                {
                    "h2": "What the slab is for",
                    "paras": [
                        "The first question is what will sit on it and what will drive on it. A shed pad, a garage floor, a workshop with heavy tools and an equipment pad each put different loads on the concrete. That shapes the thickness, whether reinforcement is used and what kind, and how the base is built. We talk through those choices with you rather than using one recipe for every slab.",
                        "If a building is going on the slab, bring the building’s plans or the supplier’s pad requirements, along with the exact footprint. Square, level forms make the next trade’s job easier.",
                        "For commercial and equipment pads, also tell us how the pad will be reached: forklifts, trailers or delivery trucks crossing the edge put concentrated loads where the slab is weakest, and that changes how the edges are built.",
                    ],
                },
                {
                    "h2": "A real example: the Rome slab",
                    "paras": [
                        "One slab R&A built in Rome, GA shows the usual sequence over two days. First the forms were set square and to grade. Then a gravel base was spread and compacted inside them. A vapor barrier went down over the base, and steel was laid and set in place. On the second day came the pour, screeding, floating and the finish.",
                        "Each layer has a job. The base drains and spreads the load. The vapor barrier slows moisture rising from the ground into the slab, which matters under anything enclosed. Steel, where the job calls for it, sits up inside the slab so it can do its work.",
                    ],
                },
                {
                    "h2": "Clay, slope and getting it level",
                    "paras": [
                        "Red clay moves with moisture, and many lots around here are not flat. Getting a slab level on a sloped site means cutting, filling and compacting carefully so one side is not sitting on looser soil than the other. Water running toward the slab from uphill needs a path around it.",
                        "Large slabs are often finished with a power trowel for a smooth, even surface inside a building, while an outdoor pad usually gets a broom finish for grip. Control joints are planned so the slab has a place to move as it cures.",
                    ],
                },
                {
                    "h2": "Weather and when it is ready",
                    "paras": [
                        "Summer heat and humidity, afternoon storms and winter cold all change how a slab sets and how it should be cured. Pour days are set around the forecast. New concrete keeps gaining strength for weeks, so ask us when it is ready for framing, a shed or equipment.",
                        "Access is worth thinking about early, too. A slab at the back of a lot or behind a fence needs a way for materials and concrete to get there, and soft clay after a week of rain can make that harder. Photos showing the route from the street to the site help us plan the work and the pour day.",
                    ],
                },
            ],
            "includes": [
                "Garage slabs",
                "Shed and storage building pads",
                "Workshop floors",
                "Equipment pads",
                "Vapor barrier and reinforcement where needed",
                "Broom or power-troweled finishes",
            ],
            "faqs": [
                {
                    "q": "How thick does my slab need to be?",
                    "a": "It depends on what goes on it, the soil and the size of the pour. A building or equipment supplier may also have requirements. Tell us the use and share any plans, and we will talk through thickness and reinforcement.",
                },
                {
                    "q": "Do I need a vapor barrier?",
                    "a": "Under enclosed spaces like a garage or workshop, a vapor barrier helps slow ground moisture coming up into the slab. Whether it fits your project is part of the scope conversation.",
                },
                {
                    "q": "What should I send for a slab estimate?",
                    "a": "The size and location, what will go on the slab, photos of the site showing slope and access, and any plans or pad requirements from a building supplier.",
                },
            ],
        },
        "es": {
            "name": "Losas de concreto",
            "title": "Losas de concreto para garajes, bodegas y talleres | R&A",
            "description": "Losas de concreto para garajes, bodegas, talleres y equipos en Metro Atlanta: cimbra, base de grava, barrera de vapor y acero si se requiere, y el acabado.",
            "h1": "Losas de concreto para garajes, bodegas, talleres y equipos",
            "lede": "Una losa es la base de otra cosa: un garaje, una bodega, un taller, un equipo. Tiene que quedar nivelada, a escuadra y hecha para la carga. R&A cuela losas para casas y negocios en el noroeste del área metropolitana de Atlanta, de Dallas a Rome.",
            "photo_alt": "Equipo de R&A dando el acabado a una losa de concreto nueva en un trabajo en Rome, GA",
            "sections": [
                {
                    "h2": "Para qué es la losa",
                    "paras": [
                        "La primera pregunta es qué va a estar encima y qué va a circular sobre ella. Una base para bodega, el piso de un garaje, un taller con herramienta pesada y una base para equipo cargan el concreto de forma distinta. Eso define el grosor, si lleva refuerzo y de qué tipo, y cómo se hace la base. Platicamos esas decisiones con usted en vez de usar una sola receta para todas las losas.",
                        "Si sobre la losa va una construcción, tenga a la mano los planos o los requisitos del proveedor para la base, con las medidas exactas. Una cimbra a escuadra y nivelada facilita el trabajo de quien sigue.",
                        "En bases comerciales y para equipo, díganos también cómo se llegará a la base: montacargas, remolques o camiones de reparto que cruzan la orilla concentran la carga donde la losa es más débil, y eso cambia cómo se construyen las orillas.",
                    ],
                },
                {
                    "h2": "Un ejemplo real: la losa de Rome",
                    "paras": [
                        "Una losa que R&A construyó en Rome, GA muestra la secuencia normal en dos días. Primero se colocó la cimbra a escuadra y a nivel. Luego se tendió y se compactó una base de grava. Sobre la base se puso una barrera de vapor, y después se colocó el acero. El segundo día vinieron el colado, el reglado, el aplanado y el acabado.",
                        "Cada capa tiene su función. La base drena y reparte la carga. La barrera de vapor reduce la humedad que sube del suelo a la losa, algo importante debajo de cualquier espacio cerrado. El acero, cuando el trabajo lo requiere, queda levantado dentro de la losa para que haga su trabajo.",
                    ],
                },
                {
                    "h2": "Arcilla, pendiente y dejarla nivelada",
                    "paras": [
                        "La arcilla roja se mueve con la humedad, y muchos terrenos de la zona no son planos. Nivelar una losa en un terreno con pendiente requiere cortar, rellenar y compactar con cuidado, para que un lado no quede sobre tierra más suelta que el otro. El agua que baja hacia la losa necesita un camino para rodearla.",
                        "Las losas grandes muchas veces se terminan con allanadora mecánica para una superficie lisa y pareja dentro de una construcción; una base al aire libre normalmente lleva acabado escobillado para dar agarre. Las juntas de control se planean para que la losa tenga dónde moverse mientras fragua.",
                    ],
                },
                {
                    "h2": "El clima y cuándo está lista",
                    "paras": [
                        "El calor y la humedad del verano, las tormentas de la tarde y el frío del invierno cambian cómo fragua una losa y cómo debe curarse. Las fechas de colado se fijan según el pronóstico. El concreto nuevo sigue ganando resistencia durante semanas, así que pregúntenos cuándo está lista para construir encima, poner una bodega o meter equipo.",
                        "También conviene pensar pronto en el acceso. Una losa al fondo del terreno o detrás de una cerca necesita un paso para los materiales y el concreto, y la arcilla blanda después de una semana de lluvia lo puede complicar. Las fotos del camino desde la calle hasta el lugar nos ayudan a planear el trabajo y el día del colado.",
                    ],
                },
            ],
            "includes": [
                "Losas para garaje",
                "Bases para bodegas y almacenes",
                "Pisos de taller",
                "Bases para equipos",
                "Barrera de vapor y refuerzo cuando se requiere",
                "Acabado escobillado o allanado a máquina",
            ],
            "faqs": [
                {
                    "q": "¿Qué grosor necesita mi losa?",
                    "a": "Depende de lo que va encima, del suelo y del tamaño del colado. El proveedor de la construcción o del equipo también puede tener requisitos. Díganos el uso y comparta los planos, y vemos juntos el grosor y el refuerzo.",
                },
                {
                    "q": "¿Necesito barrera de vapor?",
                    "a": "Debajo de espacios cerrados como un garaje o un taller, la barrera de vapor ayuda a frenar la humedad del suelo que sube a la losa. Si conviene en su proyecto se define al platicar el alcance.",
                },
                {
                    "q": "¿Qué debo enviar para un estimado de losa?",
                    "a": "El tamaño y la ubicación, qué va a ir sobre la losa, fotos del terreno que muestren la pendiente y el acceso, y los planos o requisitos de base del proveedor de la construcción.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Stamped and colored concrete
    # ------------------------------------------------------------------
    {
        "slug": "stamped-colored-concrete",
        "es_slug": "concreto-estampado-y-de-color",
        "photo": None,
        "cities": ["marietta", "kennesaw", "woodstock", "acworth", "atlanta", "douglasville", "cartersville"],
        "related": ["patios", "driveways", "hardscape-pavers"],
        "en": {
            "name": "Stamped and colored concrete",
            "title": "Stamped & Colored Concrete in Metro Atlanta | R&A",
            "description": "Stamped and colored concrete for patios, walks and driveways around Atlanta: pattern and color pressed into fresh concrete to look like stone, slate or brick.",
            "h1": "Stamped and colored concrete for patios, walks and driveways",
            "lede": "Stamped concrete presses a pattern into fresh concrete so a patio, walk or driveway takes on the look of stone, slate or brick. Color can be added to match the house or the landscape. It is still concrete underneath, so the same base, joints and cure apply.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "Choosing a pattern and color",
                    "paras": [
                        "Patterns range from the look of cut stone and slate to brick and cobble. Look at the house, the trim and anything already in the yard, like a stone wall or brick steps, and choose something that sits comfortably with them. Large outdoor spaces can take a bolder pattern; a narrow walk usually looks better with something simpler.",
                        "Color can run through the concrete or be worked into the surface, and an accent color can bring out the texture. Concrete colors look different wet and dry, and in sun and shade, so it helps to see a sample in daylight before deciding.",
                        "Bring examples. Photos of stamped work you like, a picture of the stone or brick on your house, or even a paint chip close to the color you want all make the conversation easier. If you are matching existing stamped concrete, keep in mind that an exact match to an older, weathered surface is hard, and a contrasting border can be a cleaner way to join old and new.",
                    ],
                },
                {
                    "h2": "Timing matters more than usual",
                    "paras": [
                        "Stamping happens while the concrete is still workable, in a window between the pour and the set. The crew has to press the pattern evenly across the whole area before the surface stiffens. On a hot, humid Georgia afternoon that window shrinks, which is why stamped pours are planned around the forecast and the size of the area.",
                        "A summer thunderstorm on a freshly stamped surface can leave marks, and a hard freeze can damage concrete that has not cured. If the weather looks wrong, moving the pour is the better choice.",
                    ],
                },
                {
                    "h2": "Same foundations as any slab",
                    "paras": [
                        "A stamped finish does not change what happens below it. The red clay still needs grading and compaction, the gravel base still needs to drain, and the slab still needs slope to shed water away from the house. On sloped lots, those decisions come first.",
                        "Control joints are still needed, because stamped concrete shrinks and moves like any other. A good layout places joints along pattern lines where they are less noticeable.",
                    ],
                },
                {
                    "h2": "Living with it",
                    "paras": [
                        "Stamped surfaces are usually sealed, and a sealed surface can be more slippery when wet than a broom finish. Around steps, slopes or a pool, ask about texture options. Sealers wear over time, so plan on resealing as part of upkeep.",
                        "Darker colors absorb more summer sun and can get hot under bare feet, which is worth weighing for a pool area or a patio used in the afternoon. In shady spots under trees, a sealed surface may also collect leaves and stay damp longer, so regular sweeping and rinsing help keep it looking its best.",
                    ],
                },
            ],
            "includes": [
                "Stamped patios",
                "Stamped walks and entries",
                "Stamped driveways",
                "Colored concrete",
                "Accent borders",
            ],
            "faqs": [
                {
                    "q": "Can you stamp a driveway?",
                    "a": "Yes, stamped and colored concrete can be used on driveways as well as patios and walks. The base and joint planning still matter as much as on any driveway.",
                },
                {
                    "q": "Is stamped concrete slippery?",
                    "a": "A sealed stamped surface can be slicker when wet than a broom finish. Ask about texture and sealer options for areas near steps, slopes or water.",
                },
                {
                    "q": "What should I send to start an estimate?",
                    "a": "The area and rough size, photos of the site, and any pattern or color examples you like, even photos from elsewhere. Tell us how the area will be used.",
                },
            ],
        },
        "es": {
            "name": "Concreto estampado y de color",
            "title": "Concreto estampado y de color en Metro Atlanta | R&A",
            "description": "Concreto estampado y de color para patios, caminos y entradas de autos en Atlanta: diseño y color en el concreto fresco con apariencia de piedra o ladrillo.",
            "h1": "Concreto estampado y de color para patios, caminos y entradas",
            "lede": "El concreto estampado imprime un diseño en el concreto fresco para que un patio, un camino o una entrada de autos tenga la apariencia de piedra, pizarra o ladrillo. Se le puede agregar color para combinar con la casa o el jardín. Debajo sigue siendo concreto, así que la base, las juntas y el fraguado importan igual.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "Cómo elegir diseño y color",
                    "paras": [
                        "Los diseños van desde la apariencia de piedra cortada y pizarra hasta ladrillo y empedrado. Fíjese en la casa, los detalles y lo que ya hay en el jardín, como un muro de piedra o escalones de ladrillo, y elija algo que combine. Los espacios grandes aceptan un diseño más llamativo; un camino angosto suele verse mejor con algo sencillo.",
                        "El color puede ir en toda la mezcla o aplicarse en la superficie, y un color de acento puede resaltar la textura. Los colores del concreto se ven distintos mojados y secos, al sol y a la sombra, así que conviene ver una muestra con luz de día antes de decidir.",
                        "Traiga ejemplos. Fotos de trabajos estampados que le gusten, una imagen de la piedra o el ladrillo de su casa, o hasta una muestra de pintura parecida al color que quiere facilitan la conversación. Si busca igualar un concreto estampado existente, tome en cuenta que es difícil igualar exactamente una superficie vieja y gastada, y un borde de contraste puede ser una forma más limpia de unir lo viejo con lo nuevo.",
                    ],
                },
                {
                    "h2": "El momento importa más que nunca",
                    "paras": [
                        "El estampado se hace mientras el concreto todavía se puede trabajar, en el tiempo entre el colado y el fraguado. El equipo tiene que imprimir el diseño de manera pareja en toda el área antes de que la superficie se endurezca. En una tarde calurosa y húmeda de Georgia ese tiempo se acorta, por eso los colados estampados se planean según el pronóstico y el tamaño del área.",
                        "Una tormenta de verano sobre un estampado fresco puede dejar marcas, y una helada fuerte puede dañar el concreto que no ha fraguado. Si el clima no se ve bien, es mejor mover el colado.",
                    ],
                },
                {
                    "h2": "La misma base que cualquier losa",
                    "paras": [
                        "Un acabado estampado no cambia lo que pasa por debajo. La arcilla roja sigue necesitando nivelación y compactación, la base de grava tiene que drenar y la losa necesita pendiente para alejar el agua de la casa. En terrenos con pendiente, esas decisiones van primero.",
                        "Las juntas de control siguen siendo necesarias, porque el concreto estampado se contrae y se mueve como cualquier otro. Un buen trazo coloca las juntas sobre las líneas del diseño, donde se notan menos.",
                    ],
                },
                {
                    "h2": "En el día a día",
                    "paras": [
                        "Las superficies estampadas normalmente se sellan, y una superficie sellada puede ser más resbalosa mojada que un acabado escobillado. Cerca de escalones, pendientes o una alberca, pregunte por opciones de textura. El sellador se desgasta con el tiempo, así que considere volver a sellar como parte del mantenimiento.",
                        "Los colores oscuros absorben más sol en verano y pueden calentarse bajo los pies descalzos, algo que conviene considerar en el área de una alberca o en un patio que se usa por la tarde. En lugares con sombra bajo los árboles, una superficie sellada también puede juntar hojas y quedarse húmeda más tiempo, así que barrer y enjuagar con regularidad ayuda a que se vea bien.",
                    ],
                },
            ],
            "includes": [
                "Patios estampados",
                "Caminos y accesos estampados",
                "Entradas de autos estampadas",
                "Concreto de color",
                "Bordes decorativos",
            ],
            "faqs": [
                {
                    "q": "¿Se puede estampar una entrada de autos?",
                    "a": "Sí, el concreto estampado y de color se puede usar en entradas de autos, además de patios y caminos. La base y el plan de juntas importan igual que en cualquier entrada.",
                },
                {
                    "q": "¿El concreto estampado es resbaloso?",
                    "a": "Una superficie estampada y sellada puede ser más resbalosa mojada que un acabado escobillado. Pregunte por opciones de textura y sellador para áreas cerca de escalones, pendientes o agua.",
                },
                {
                    "q": "¿Qué debo enviar para empezar un estimado?",
                    "a": "El área y su tamaño aproximado, fotos del lugar y ejemplos de diseños o colores que le gusten, aunque sean fotos de otros lugares. Díganos cómo se va a usar el área.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Hardscape and pavers
    # ------------------------------------------------------------------
    {
        "slug": "hardscape-pavers",
        "es_slug": "hardscape-y-adoquines",
        "photo": None,
        "cities": ["marietta", "kennesaw", "woodstock", "acworth", "powder-springs", "atlanta", "dallas"],
        "related": ["patios", "retaining-walls-fire-pits", "stamped-colored-concrete"],
        "en": {
            "name": "Hardscape and pavers",
            "title": "Paver Patios, Walkways & Hardscape | R&A Concrete",
            "description": "Paver patios, walkways and borders, plus hardscape that ties an outdoor space together, built on compacted bases that drain on north-west Atlanta red clay.",
            "h1": "Paver patios, walkways and hardscape that hold their line",
            "lede": "Pavers are individual units laid in a pattern, and hardscape is everything built that ties an outdoor space together. R&A lays paver patios, walkways and borders across north-west metro Atlanta, and plans them with the concrete and walls around them.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "Pavers or poured concrete?",
                    "paras": [
                        "Both can make a good patio or walk. Pavers give you a wide range of shapes, colors and patterns, and because each unit is separate, a section can be lifted and relaid if something underneath needs attention. Poured concrete gives a continuous surface and can be stamped or colored. Some projects use both, like a concrete patio with a paver border.",
                        "The right answer depends on the look you want, how the area is used and the site itself. Tell us what you are picturing and we can talk through the tradeoffs.",
                        "Pavers also suit spots where a slab would be awkward, like a path that winds through planting beds or an area over tree roots you want to disturb as little as possible. A paver surface can usually be walked on as soon as it is laid and compacted, with no cure time, which helps when a patio needs to be usable quickly.",
                    ],
                },
                {
                    "h2": "It is all in the base",
                    "paras": [
                        "A paver surface is only as flat as what it sits on. On red clay, that means excavating to the right depth, compacting the soil, then building up a compacted gravel base and a bedding layer that the pavers are set into. Skimp on any of those and pavers settle, rock or separate.",
                        "Drainage is part of the base design. Water should run off the surface and away from the house, and the base should let water that gets through drain out instead of turning the clay below into mud. On sloped yards, the grade is worked out before a single paver goes down.",
                    ],
                },
                {
                    "h2": "Edges and joints",
                    "paras": [
                        "Edge restraint keeps the field of pavers from spreading. Along a lawn or planting bed, a border holds the pattern tight; against a concrete walk or driveway, the transition has to be set at the right height so nothing becomes a trip edge.",
                        "The joints between pavers are filled with sand that locks the units together. Heavy summer storms can wash loose sand out of new joints, so they may need topping up after the first few rains.",
                    ],
                },
                {
                    "h2": "Tying the space together",
                    "paras": [
                        "Hardscape is where a patio, a walk, a sitting wall and a fire pit start to read as one place. Planning them together lets steps, borders and walls line up, and lets drainage work across the whole area rather than piece by piece.",
                        "If the work will happen in stages, say so at the start. A first phase can be laid out with the next one in mind, so a future wall or walk does not mean pulling up what was just built.",
                    ],
                },
            ],
            "includes": [
                "Paver patios",
                "Paver walkways",
                "Borders and edging",
                "Hardscape layouts with walls and fire pits",
                "Paver borders around concrete",
            ],
            "faqs": [
                {
                    "q": "Are pavers better than concrete?",
                    "a": "Neither is better everywhere. Pavers offer more patterns and can be relaid in sections; poured concrete gives a continuous surface. The look, use and site decide which fits.",
                },
                {
                    "q": "Why do pavers sink or shift?",
                    "a": "Usually because of the base: not enough excavation, compaction or drainage, or missing edge restraint. On clay soil the base design matters even more.",
                },
                {
                    "q": "What should I send to start a paver estimate?",
                    "a": "Photos of the area, rough measurements, how it will be used, and any paver styles or colors you like. Notes on where water runs during storms are useful too.",
                },
            ],
        },
        "es": {
            "name": "Hardscape y adoquines",
            "title": "Patios de adoquín, caminos y hardscape | R&A Concrete",
            "description": "Patios, caminos y bordes de adoquín, y hardscape que une el espacio exterior, sobre bases compactadas que drenan bien en la arcilla roja al noroeste de Atlanta.",
            "h1": "Patios de adoquín, caminos y hardscape que mantienen su forma",
            "lede": "Los adoquines son piezas individuales colocadas en un diseño, y el hardscape es todo lo construido que le da unidad a un espacio exterior. R&A coloca patios, caminos y bordes de adoquín en el noroeste del área metropolitana de Atlanta, y los planea junto con el concreto y los muros que los rodean.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "¿Adoquín o concreto colado?",
                    "paras": [
                        "Los dos pueden dar un buen patio o camino. El adoquín ofrece muchas formas, colores y diseños, y como cada pieza va suelta, una sección se puede levantar y volver a colocar si algo debajo necesita atención. El concreto colado da una superficie continua y se puede estampar o pintar con color. Algunos proyectos usan los dos, como un patio de concreto con borde de adoquín.",
                        "La respuesta depende de la apariencia que busca, de cómo se usa el área y del terreno. Cuéntenos lo que imagina y vemos juntos las ventajas de cada opción.",
                        "El adoquín también funciona donde una losa sería complicada, como un camino que serpentea entre jardineras o un área sobre raíces que conviene tocar lo menos posible. Una superficie de adoquín normalmente se puede pisar en cuanto se coloca y se compacta, sin tiempo de fraguado, lo que ayuda cuando un patio tiene que usarse pronto.",
                    ],
                },
                {
                    "h2": "Todo está en la base",
                    "paras": [
                        "Una superficie de adoquín queda tan plana como lo que tiene debajo. En arcilla roja eso significa excavar a la profundidad correcta, compactar el suelo y luego formar una base de grava compactada y una capa de asiento donde se colocan los adoquines. Si se ahorra en cualquiera de esas capas, los adoquines se hunden, se mueven o se separan.",
                        "El drenaje es parte del diseño de la base. El agua debe escurrir por la superficie lejos de la casa, y la base debe dejar salir el agua que se filtra en vez de convertir la arcilla de abajo en lodo. En jardines con pendiente, los niveles se resuelven antes de poner el primer adoquín.",
                    ],
                },
                {
                    "h2": "Bordes y juntas",
                    "paras": [
                        "El confinamiento de orilla evita que el conjunto de adoquines se abra. Junto al pasto o una jardinera, un borde mantiene el diseño firme; junto a un camino o una entrada de concreto, la transición debe quedar a la altura correcta para que nadie se tropiece.",
                        "Las juntas entre adoquines se rellenan con arena que traba las piezas entre sí. Las tormentas fuertes del verano pueden lavar la arena suelta de las juntas nuevas, así que puede ser necesario rellenarlas después de las primeras lluvias.",
                    ],
                },
                {
                    "h2": "Un espacio que se siente completo",
                    "paras": [
                        "En el hardscape es donde un patio, un camino, un muro para sentarse y una fogata empiezan a sentirse como un solo lugar. Planearlos juntos permite que escalones, bordes y muros queden alineados, y que el drenaje funcione en toda el área y no por partes.",
                        "Si el trabajo se va a hacer por etapas, dígalo desde el principio. La primera etapa se puede trazar pensando en la siguiente, para que un muro o camino futuro no obligue a levantar lo que se acaba de construir.",
                    ],
                },
            ],
            "includes": [
                "Patios de adoquín",
                "Caminos de adoquín",
                "Bordes y orillas",
                "Diseños de hardscape con muros y fogatas",
                "Bordes de adoquín alrededor del concreto",
            ],
            "faqs": [
                {
                    "q": "¿El adoquín es mejor que el concreto?",
                    "a": "Ninguno es mejor en todos los casos. El adoquín ofrece más diseños y se puede volver a colocar por secciones; el concreto colado da una superficie continua. La apariencia, el uso y el terreno deciden cuál conviene.",
                },
                {
                    "q": "¿Por qué se hunden o se mueven los adoquines?",
                    "a": "Casi siempre por la base: poca excavación, compactación o drenaje, o falta de confinamiento en las orillas. En suelo de arcilla, el diseño de la base importa todavía más.",
                },
                {
                    "q": "¿Qué debo enviar para un estimado de adoquín?",
                    "a": "Fotos del área, medidas aproximadas, cómo se va a usar y los estilos o colores de adoquín que le gusten. También sirve anotar por dónde corre el agua cuando llueve fuerte.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Retaining walls, sitting walls and fire pits
    # ------------------------------------------------------------------
    {
        "slug": "retaining-walls-fire-pits",
        "es_slug": "muros-de-contencion-y-fogatas",
        "photo": None,
        "cities": ["dallas", "hiram", "powder-springs", "villa-rica", "woodstock", "cartersville", "rockmart", "rome"],
        "related": ["patios", "hardscape-pavers"],
        "en": {
            "name": "Retaining walls, sitting walls and fire pits",
            "title": "Retaining Walls, Sitting Walls & Fire Pits | R&A",
            "description": "Retaining walls for sloped north-west Atlanta lots, sitting walls to frame a patio and fire pits to finish it, planned around drainage, clay soil and the grade.",
            "h1": "Retaining walls, sitting walls and fire pits",
            "lede": "On a sloped lot, a retaining wall can turn a hillside into usable yard. A sitting wall frames a patio and gives guests a place to sit, and a fire pit finishes the space. R&A builds all three across north-west metro Atlanta, and plans them around the grade and the water.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "What a retaining wall is up against",
                    "paras": [
                        "A retaining wall holds back soil that wants to move downhill. Red clay is heavy when it is wet, and after a long rain or a summer storm the soil behind a wall is carrying water too. That water is often the real problem: when it cannot get out, the pressure on the wall builds.",
                        "That is why drainage is designed in from the start. Free-draining material behind the wall and a way for water to leave at the bottom keep pressure down. A good footing on compacted ground keeps the wall from settling or leaning.",
                        "Before an estimate, photos of the slope from the bottom and from the side are the most useful. Note how long the wall would run, roughly how much grade it would hold, and where water runs or collects during a storm. If you know where your property lines are, mark them, since a wall near a line raises its own questions.",
                    ],
                },
                {
                    "h2": "Height, slope and the rules",
                    "paras": [
                        "The taller the wall and the steeper the slope above it, the more it has to resist. Short landscape walls are a different job from walls that hold up a driveway or a building. Taller walls, or walls near property lines, structures or the street, may need an engineered design or a permit.",
                        "Requirements depend on whether you are inside city limits or in the unincorporated county, so check with the city or county that covers your address. Tell us the height and what is above the wall when you ask for an estimate.",
                    ],
                },
                {
                    "h2": "Sitting walls that frame a patio",
                    "paras": [
                        "A sitting wall is a low wall built at a comfortable seat height along the edge of a patio. It defines the space, adds seating without more furniture, and on a sloped yard can also hold back a little grade. Built with the patio, it can follow the same curve or line.",
                        "Height and width are worth getting right. Too low and it is uncomfortable to sit on; too narrow and it feels like a curb. A cap wide enough to set down a plate or a drink makes a sitting wall far more useful. Where it also holds back soil, it needs the same attention to drainage and footing as any retaining wall.",
                    ],
                },
                {
                    "h2": "Fire pits that finish it",
                    "paras": [
                        "A fire pit works best when it is planned with the patio: far enough from the house and trees, with room for chairs all the way around, and on a base that will not shift. Ask about fire pit rules where you live, since cities, counties and neighborhood associations may have their own.",
                        "Winter freezes and summer heat both work on outdoor masonry and concrete, so materials and construction are chosen for the weather they will see.",
                    ],
                },
            ],
            "includes": [
                "Retaining walls",
                "Sitting walls",
                "Fire pits",
                "Wall drainage planning",
                "Walls and fire pits built with a new patio",
            ],
            "faqs": [
                {
                    "q": "Does my retaining wall need a permit or an engineer?",
                    "a": "It depends on the height, what the wall supports and where you are. Taller walls and walls near structures or property lines are more likely to need one. Check with your city or county, and tell us the details.",
                },
                {
                    "q": "Why do retaining walls lean or fail?",
                    "a": "Water trapped behind the wall is a common cause, along with a weak footing. Drainage and a solid base are planned before the wall goes up.",
                },
                {
                    "q": "Can a fire pit be added to an existing patio?",
                    "a": "Often, yes. Send photos of the patio and the yard around it, with rough measurements, and we can talk through placement.",
                },
            ],
        },
        "es": {
            "name": "Muros de contención, muros para sentarse y fogatas",
            "title": "Muros de contención, muros para sentarse y fogatas | R&A",
            "description": "Muros de contención para terrenos con pendiente, muros para sentarse que enmarcan el patio y fogatas, planeados según el drenaje, la arcilla y los niveles.",
            "h1": "Muros de contención, muros para sentarse y fogatas",
            "lede": "En un terreno con pendiente, un muro de contención puede convertir una ladera en jardín útil. Un muro para sentarse enmarca el patio y da dónde sentarse, y una fogata completa el espacio. R&A construye los tres en el noroeste del área metropolitana de Atlanta y los planea según los niveles y el agua.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "Contra qué trabaja un muro de contención",
                    "paras": [
                        "Un muro de contención sostiene la tierra que quiere bajar por la pendiente. La arcilla roja pesa mucho mojada, y después de una lluvia larga o una tormenta de verano la tierra detrás del muro también carga agua. Muchas veces ese agua es el verdadero problema: cuando no tiene salida, la presión sobre el muro aumenta.",
                        "Por eso el drenaje se diseña desde el principio. Material que drene detrás del muro y una salida para el agua en la parte baja mantienen la presión controlada. Una buena cimentación sobre suelo compactado evita que el muro se hunda o se incline.",
                        "Antes del estimado, lo más útil son fotos de la pendiente desde abajo y de lado. Anote qué largo tendría el muro, cuánta tierra sostendría más o menos y por dónde corre o se junta el agua cuando llueve. Si sabe dónde están sus linderos, márquelos, porque un muro cerca del límite trae sus propias preguntas.",
                    ],
                },
                {
                    "h2": "Altura, pendiente y reglamentos",
                    "paras": [
                        "Entre más alto el muro y más empinada la pendiente de arriba, más tiene que resistir. Un muro bajo de jardín es un trabajo distinto a un muro que sostiene una entrada de autos o una construcción. Los muros más altos, o los que están cerca de linderos, construcciones o la calle, pueden necesitar un diseño de ingeniería o un permiso.",
                        "Los requisitos dependen de si está dentro de los límites de una ciudad o en zona no incorporada del condado, así que consulte con la ciudad o el condado que corresponde a su dirección. Al pedir su estimado, díganos la altura y qué hay arriba del muro.",
                    ],
                },
                {
                    "h2": "Muros para sentarse que enmarcan el patio",
                    "paras": [
                        "Un muro para sentarse es un muro bajo, a una altura cómoda de asiento, en la orilla del patio. Define el espacio, agrega lugares para sentarse sin más muebles y, en un jardín con pendiente, también puede sostener un poco de tierra. Si se construye con el patio, puede seguir la misma curva o línea.",
                        "Vale la pena acertar con la altura y el ancho. Si es muy bajo, es incómodo para sentarse; si es muy angosto, se siente como una guarnición. Una tapa lo bastante ancha para dejar un plato o una bebida hace mucho más útil un muro para sentarse. Cuando además sostiene tierra, necesita la misma atención al drenaje y a la cimentación que cualquier muro de contención.",
                    ],
                },
                {
                    "h2": "Fogatas que completan el espacio",
                    "paras": [
                        "Una fogata funciona mejor cuando se planea con el patio: lo bastante lejos de la casa y de los árboles, con espacio para sillas alrededor y sobre una base que no se mueva. Pregunte por las reglas sobre fogatas donde vive, porque ciudades, condados y asociaciones de vecinos pueden tener las suyas.",
                        "Las heladas del invierno y el calor del verano afectan la mampostería y el concreto al aire libre, así que los materiales y la construcción se eligen para el clima que van a enfrentar.",
                    ],
                },
            ],
            "includes": [
                "Muros de contención",
                "Muros para sentarse",
                "Fogatas",
                "Planeación del drenaje del muro",
                "Muros y fogatas junto con un patio nuevo",
            ],
            "faqs": [
                {
                    "q": "¿Mi muro de contención necesita permiso o ingeniero?",
                    "a": "Depende de la altura, de lo que sostiene el muro y de dónde está. Los muros más altos y los que están cerca de construcciones o linderos tienen más probabilidad de necesitarlo. Consulte con su ciudad o condado y cuéntenos los detalles.",
                },
                {
                    "q": "¿Por qué se inclinan o fallan los muros de contención?",
                    "a": "Una causa común es el agua atrapada detrás del muro, junto con una cimentación débil. El drenaje y una base firme se planean antes de levantar el muro.",
                },
                {
                    "q": "¿Se puede agregar una fogata a un patio existente?",
                    "a": "Muchas veces, sí. Envíe fotos del patio y del jardín alrededor, con medidas aproximadas, y vemos juntos dónde colocarla.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------
    # Pool renovations
    # ------------------------------------------------------------------
    {
        "slug": "pool-renovations",
        "es_slug": "renovacion-de-albercas",
        "photo": None,
        "cities": ["marietta", "kennesaw", "woodstock", "acworth", "powder-springs", "douglasville"],
        "related": ["stamped-colored-concrete", "hardscape-pavers", "patios"],
        "en": {
            "name": "Pool renovations",
            "title": "Concrete Around Your Pool: Pool Renovations | R&A",
            "description": "Renovating the concrete and hardscape around an existing pool in north-west metro Atlanta. Drainage, joints, texture and finish choices. Tell us your plans.",
            "h1": "Pool renovations: the concrete and hardscape around your pool",
            "lede": "R&A works on the concrete and hardscape around an existing pool: the surfaces you walk, sit and dry off on. Every pool area is different, so the scope starts with a conversation. Tell us what you have in mind.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "Start with what you want to change",
                    "paras": [
                        "Some owners want more room around the pool for chairs and a table. Others want a new look, a surface that is easier on bare feet, a path from the house, or a sitting wall and planting area that ties the pool into the yard. Some just want the area to drain better after a storm.",
                        "Photos of the whole pool area, rough measurements and a short list of what bothers you about it now are the best way to start. From there we can talk about what is realistic for your yard.",
                        "Note anything near the pool that the work needs to respect: equipment pads, drains, plumbing runs you know about, fences and gates, and trees whose roots reach the area. It also helps to know how the pool is used, whether it is mostly lounging, kids running around the edge, or entertaining, because that shapes how much space and what kind of surface make sense.",
                    ],
                },
                {
                    "h2": "Water is the main design problem",
                    "paras": [
                        "A pool area deals with water from two directions: splash and rinse water from the pool side, and rain from the roof and yard. Surfaces need to be pitched so water moves away from the pool and away from the house, toward a place that can take it.",
                        "On red clay, water that sits under concrete or pavers softens the ground and leads to settling. Base preparation and drainage get the same attention here as under a driveway, and on sloped lots, more.",
                    ],
                },
                {
                    "h2": "Surfaces for bare feet",
                    "paras": [
                        "Around a pool, texture and temperature matter as much as looks. Georgia summer sun heats surfaces quickly, and wet surfaces get slick. A broom finish gives grip; stamped and colored concrete and pavers give more design options, and texture and sealer choices affect how they feel underfoot.",
                        "Joints matter here too. Concrete moves with heat and moisture, and control joints give that movement a place to go. Where new work meets existing concrete or the pool edge, the transition is planned so it stays even.",
                        "Fresh concrete and pool water chemistry do not mix well during the cure, so rinse water and splash near new work are worth keeping in mind in the first weeks. We will give you care tips for your surface when the work is done.",
                    ],
                },
                {
                    "h2": "Planning around the pool season",
                    "paras": [
                        "Concrete work is planned around the forecast, and fresh concrete needs time to cure before heavy use, so timing around the swimming season is worth thinking about early. Ask us about scheduling when you reach out.",
                        "Spring and fall often bring milder pour days than the peak of summer, but Georgia weather can change quickly in any season. Planning early leaves room to move a pour date if a storm or a cold snap comes through, without cutting into the time you want to spend in the pool.",
                    ],
                },
            ],
            "includes": [
                "Concrete around an existing pool",
                "Hardscape around the pool area",
                "Stamped or colored finishes",
                "Paver options",
                "Walks and sitting walls near the pool",
            ],
            "faqs": [
                {
                    "q": "What pool work does R&A do?",
                    "a": "R&A works on the concrete and hardscape around an existing pool. The exact scope depends on the project, so tell us what you have in mind and we will let you know what fits.",
                },
                {
                    "q": "What finish works best around a pool?",
                    "a": "It depends on the look you want and how the area is used. Grip when wet and how hot the surface gets in the sun are both worth weighing. We can talk through broom, stamped, colored and paver options.",
                },
                {
                    "q": "What should I send to start?",
                    "a": "Photos of the pool and the area around it from several angles, rough measurements, notes on any drainage problems, and a short description of what you want to change.",
                },
            ],
        },
        "es": {
            "name": "Renovación de albercas",
            "title": "Renovación de albercas: concreto y hardscape alrededor | R&A",
            "description": "Renovación del concreto y el hardscape alrededor de una alberca existente al noroeste de Atlanta. Drenaje, juntas, textura y acabados. Cuéntenos su idea.",
            "h1": "Renovación de albercas: el concreto y el hardscape alrededor",
            "lede": "R&A trabaja en el concreto y el hardscape alrededor de una alberca existente: las superficies donde se camina, se sienta y se seca al sol. Cada área de alberca es distinta, así que el alcance empieza con una conversación. Cuéntenos qué tiene en mente.",
            "photo_alt": "",
            "sections": [
                {
                    "h2": "Empiece por lo que quiere cambiar",
                    "paras": [
                        "Algunos dueños quieren más espacio alrededor de la alberca para sillas y una mesa. Otros buscan una nueva apariencia, una superficie más cómoda para los pies descalzos, un camino desde la casa, o un muro para sentarse y una jardinera que integren la alberca al jardín. Otros solo quieren que el área drene mejor después de una tormenta.",
                        "Fotos de toda el área de la alberca, medidas aproximadas y una lista corta de lo que no le gusta ahora son la mejor forma de empezar. A partir de ahí vemos qué es realista para su jardín.",
                        "Anote todo lo que hay cerca de la alberca y que el trabajo debe respetar: bases del equipo, coladeras, tuberías que conozca, cercas y puertas, y árboles cuyas raíces llegan al área. También ayuda saber cómo se usa la alberca, si es más para descansar, para niños corriendo por la orilla o para reuniones, porque eso define cuánto espacio y qué tipo de superficie conviene.",
                    ],
                },
                {
                    "h2": "El agua es el principal reto",
                    "paras": [
                        "Un área de alberca recibe agua por dos lados: las salpicaduras y el enjuague desde la alberca, y la lluvia del techo y del jardín. Las superficies deben tener pendiente para alejar el agua de la alberca y de la casa, hacia un lugar que pueda recibirla.",
                        "En arcilla roja, el agua que se queda debajo del concreto o de los adoquines ablanda el suelo y provoca hundimientos. La preparación de la base y el drenaje reciben la misma atención que debajo de una entrada de autos, y en terrenos con pendiente, más.",
                    ],
                },
                {
                    "h2": "Superficies para pies descalzos",
                    "paras": [
                        "Alrededor de una alberca, la textura y la temperatura importan tanto como la apariencia. El sol del verano en Georgia calienta las superficies rápido, y las superficies mojadas se vuelven resbalosas. El acabado escobillado da agarre; el concreto estampado y de color y los adoquines dan más opciones de diseño, y la textura y el sellador cambian cómo se sienten al pisar.",
                        "Las juntas también importan aquí. El concreto se mueve con el calor y la humedad, y las juntas de control le dan a ese movimiento un lugar. Donde el trabajo nuevo se une con el concreto existente o con la orilla de la alberca, la transición se planea para que quede pareja.",
                        "El concreto fresco y los químicos del agua de la alberca no se llevan bien mientras fragua, así que conviene cuidar el enjuague y las salpicaduras cerca del trabajo nuevo en las primeras semanas. Al terminar le daremos consejos de cuidado para su superficie.",
                    ],
                },
                {
                    "h2": "Planear según la temporada de alberca",
                    "paras": [
                        "El trabajo de concreto se planea según el pronóstico, y el concreto fresco necesita tiempo para fraguar antes del uso pesado, así que conviene pensar desde temprano en la temporada de nado. Pregúntenos por la programación cuando nos contacte.",
                        "La primavera y el otoño suelen traer días más templados para colar que lo más fuerte del verano, pero el clima de Georgia puede cambiar rápido en cualquier temporada. Planear con tiempo deja margen para mover un colado si llega una tormenta o un frente frío, sin quitarle tiempo a la alberca.",
                    ],
                },
            ],
            "includes": [
                "Concreto alrededor de una alberca existente",
                "Hardscape en el área de la alberca",
                "Acabados estampados o de color",
                "Opciones de adoquín",
                "Caminos y muros para sentarse cerca de la alberca",
            ],
            "faqs": [
                {
                    "q": "¿Qué trabajos de alberca hace R&A?",
                    "a": "R&A trabaja en el concreto y el hardscape alrededor de una alberca existente. El alcance exacto depende del proyecto, así que cuéntenos qué tiene en mente y le diremos qué es posible.",
                },
                {
                    "q": "¿Qué acabado conviene alrededor de una alberca?",
                    "a": "Depende de la apariencia que busca y de cómo se usa el área. Vale la pena considerar el agarre cuando está mojado y qué tanto se calienta al sol. Podemos ver opciones de escobillado, estampado, color y adoquín.",
                },
                {
                    "q": "¿Qué debo enviar para empezar?",
                    "a": "Fotos de la alberca y del área alrededor desde varios ángulos, medidas aproximadas, notas sobre problemas de drenaje y una descripción breve de lo que quiere cambiar.",
                },
            ],
        },
    },
]
