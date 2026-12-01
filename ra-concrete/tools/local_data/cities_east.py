"""Local landing-page data: Cobb, Douglas, Cherokee and Atlanta towns east of R&A's Dallas, GA base.

Plain Unicode strings only. Consumed by tools/build_local.py. See BRIEF.md.
"""

CITIES = [
    # ------------------------------------------------------------------ Powder Springs
    {
        "slug": "powder-springs",
        "name": "Powder Springs",
        "county": "Cobb",
        "nearby": ["hiram", "marietta", "douglasville"],
        "services": ["driveways", "patios", "concrete-slabs", "sidewalks-walkways"],
        "en": {
            "title": "Concrete Contractor in Powder Springs, GA | R&A Concrete",
            "description": "Driveways, patios, slabs and walkways in Powder Springs, GA, poured by R&A Concrete from next door in Paulding County. Call, text photos or use the form.",
            "h1": "Concrete Work in Powder Springs, Built for West Cobb Clay",
            "lede": "Powder Springs sits on the west side of Cobb County, right where Cobb meets Paulding. R&A Concrete works out of Dallas, so this is one of the closer Cobb County towns for our crews.",
            "sections": [
                {
                    "h2": "Next door to Paulding County",
                    "paras": [
                        "Powder Springs is the Cobb County town closest to our home base. Head west out of town and you are soon in Hiram and then Dallas, so the soil, the weather and the kind of lots here are the same ones we work on in Paulding. The Silver Comet Trail runs through town on its way west into Paulding County.",
                        "The housing mix is mostly suburban subdivisions with attached garages, plus older homes and bigger lots toward the edges of town. That points to a lot of driveway work: widening a single-car drive, adding a parking pad, or replacing a driveway that has cracked and settled over the years.",
                    ],
                },
                {
                    "h2": "What red clay does to a driveway or patio",
                    "paras": [
                        "Most of the ground around Powder Springs is red clay. It holds water after a storm, swells when it is wet and shrinks as it dries. A slab poured straight onto soft clay will move with it. We grade and compact the subgrade, put down a compacted gravel base so water has somewhere to go, and add steel when the job calls for it.",
                        "Joints matter just as much. Concrete is going to crack; control joints tell it where. We plan joint spacing for the size and shape of the pour, so a patio behind the house or a long driveway cracks in a straight line inside the joint instead of wandering across the middle.",
                    ],
                },
                {
                    "h2": "City limits or unincorporated Cobb",
                    "paras": [
                        "Some Powder Springs addresses are inside the city limits and some are in unincorporated Cobb County, even with the same mailing city. That decides who handles permits and inspections for work like a new driveway apron or a larger slab. Check with the city or the county before work starts, and we can talk through what your project involves so you know what to ask.",
                        "Summer pours here are planned around heat and afternoon thunderstorms. We start early, watch the forecast and move a pour date when the weather puts the finish at risk. In winter, a hard freeze right after a pour is the thing to avoid, so we schedule around cold snaps too.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Subdivision lots in Powder Springs often call for a wider drive or an extra parking pad, and both start with a solid base on the clay.",
                "patios": "A broom-finished patio off the back door gives a Powder Springs yard usable space, pitched slightly so rain runs away from the house.",
                "concrete-slabs": "Garage, shed and workshop slabs suit the bigger lots toward the edges of town.",
                "sidewalks-walkways": "A walkway from the driveway to the front door, with even transitions, keeps feet out of the red clay after a rain.",
            },
            "faqs": [
                {
                    "q": "Do I need a permit for concrete work in Powder Springs?",
                    "a": "It depends on the project and on whether your address is inside the Powder Springs city limits or in unincorporated Cobb County. Check with the city or the county before work starts; we can talk through the scope so you know what to ask.",
                },
                {
                    "q": "How close is Powder Springs to R&A’s base?",
                    "a": "We are based in Dallas, in Paulding County, west of Powder Springs. Hiram sits between the two, so Powder Springs is close to home for our crews.",
                },
                {
                    "q": "Can you widen my existing driveway?",
                    "a": "Yes. Driveway extensions are part of our driveway work. We build a compacted base under the new section, tie it into the existing slab and set a joint at the seam, so movement between old and new concrete happens where it is meant to.",
                },
            ],
        },
        "es": {
            "title": "Contratista de concreto en Powder Springs, GA | R&A Concrete",
            "description": "Entradas de autos, patios, losas y caminos en Powder Springs, GA, hechos por R&A Concrete desde el condado de Paulding, al lado. Llame, mande fotos o escriba.",
            "h1": "Concreto en Powder Springs, hecho para la arcilla del oeste de Cobb",
            "lede": "Powder Springs está en el lado oeste del condado de Cobb, justo donde Cobb se junta con Paulding. R&A Concrete trabaja desde Dallas, así que este es uno de los pueblos de Cobb más cercanos para nuestras cuadrillas.",
            "sections": [
                {
                    "h2": "Al lado del condado de Paulding",
                    "paras": [
                        "Powder Springs es el pueblo del condado de Cobb más cercano a nuestra base. Saliendo hacia el oeste pronto se llega a Hiram y luego a Dallas, así que el suelo, el clima y el tipo de terrenos son los mismos que trabajamos en Paulding. El sendero Silver Comet cruza el pueblo rumbo al oeste, hacia el condado de Paulding.",
                        "La mayoría de las casas están en fraccionamientos con garaje integrado, además de casas más antiguas y terrenos más grandes en las orillas del pueblo. Por eso hay mucho trabajo de entradas de autos: ampliar una entrada de un solo carro, agregar un espacio de estacionamiento o reemplazar una entrada que se agrietó y se hundió con los años.",
                    ],
                },
                {
                    "h2": "Lo que la arcilla roja le hace al concreto",
                    "paras": [
                        "Casi todo el suelo de Powder Springs es arcilla roja. Retiene el agua después de una tormenta, se hincha cuando está mojada y se encoge al secarse. Una losa colada directamente sobre arcilla blanda se mueve con ella. Nivelamos y compactamos el terreno, ponemos una base de grava compactada para que el agua tenga salida y agregamos acero cuando el trabajo lo requiere.",
                        "Las juntas importan igual. El concreto se va a agrietar; las juntas de control le indican dónde. Planeamos la separación de las juntas según el tamaño y la forma del colado, para que un patio o una entrada larga se agriete en línea recta dentro de la junta y no a la mitad.",
                    ],
                },
                {
                    "h2": "¿Ciudad o condado de Cobb?",
                    "paras": [
                        "Algunas direcciones de Powder Springs están dentro de los límites de la ciudad y otras en zona no incorporada del condado de Cobb, aunque tengan el mismo nombre en el correo. Eso define quién se encarga de permisos e inspecciones para trabajos como la conexión de una entrada nueva o una losa grande. Consulte con la ciudad o el condado antes de empezar; con gusto revisamos su proyecto para que sepa qué preguntar.",
                        "En verano, los colados se planean según el calor y las tormentas de la tarde. Empezamos temprano, revisamos el pronóstico y cambiamos la fecha si el clima pone en riesgo el acabado. En invierno se evita una helada fuerte justo después del colado.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Los terrenos de fraccionamiento en Powder Springs muchas veces necesitan una entrada de autos más ancha o un espacio extra, y los dos empiezan con una base firme sobre la arcilla.",
                "patios": "Un patio con acabado escobillado junto a la puerta trasera le da espacio útil al jardín, con una ligera pendiente para que la lluvia se aleje de la casa.",
                "concrete-slabs": "Las losas para garaje, bodega y taller van bien en los terrenos más grandes de las orillas del pueblo.",
                "sidewalks-walkways": "Un camino de la entrada de autos a la puerta principal, con transiciones parejas, evita pisar el lodo de arcilla después de la lluvia.",
            },
            "faqs": [
                {
                    "q": "¿Necesito permiso para trabajos de concreto en Powder Springs?",
                    "a": "Depende del proyecto y de si su dirección está dentro de la ciudad de Powder Springs o en zona no incorporada del condado de Cobb. Consulte con la ciudad o el condado antes de empezar; podemos revisar el alcance para que sepa qué preguntar.",
                },
                {
                    "q": "¿Qué tan cerca está Powder Springs de la base de R&A?",
                    "a": "Estamos en Dallas, en el condado de Paulding, al oeste de Powder Springs. Hiram queda entre los dos, así que Powder Springs está cerca para nuestras cuadrillas.",
                },
                {
                    "q": "¿Pueden ampliar mi entrada de autos actual?",
                    "a": "Sí. Las ampliaciones son parte de nuestro trabajo de entradas de autos. Hacemos una base compactada bajo la sección nueva, la unimos a la losa existente y dejamos una junta en la unión, para que el movimiento entre el concreto viejo y el nuevo ocurra donde debe.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Douglasville
    {
        "slug": "douglasville",
        "name": "Douglasville",
        "county": "Douglas",
        "nearby": ["villa-rica", "hiram", "powder-springs"],
        "services": ["driveways", "patios", "stamped-colored-concrete", "concrete-slabs", "retaining-walls-fire-pits"],
        "en": {
            "title": "Douglasville, GA Concrete Driveways, Patios & Slabs | R&A",
            "description": "R&A Concrete pours driveways, patios, stamped concrete and commercial slabs in Douglasville and Douglas County, GA, coming south from Dallas in Paulding County.",
            "h1": "Concrete Contractor for Douglasville and Douglas County",
            "lede": "Douglasville is the Douglas County seat, stretched along I-20 west of Atlanta. R&A Concrete comes down from Dallas to pour driveways, patios and slabs for homes and businesses here.",
            "sections": [
                {
                    "h2": "A county seat on the I-20 corridor",
                    "paras": [
                        "Douglasville grew up around its historic downtown and then spread out along Interstate 20, with shopping around Arbor Place and subdivisions filling in north and south of the highway. Highway 92 runs north out of town toward Hiram and Paulding County, which is the direction R&A comes from.",
                        "That mix produces two kinds of work. Homeowners want driveways, patios and walks that hold up to clay and heavy rain. Businesses along the corridor need slabs, pads and walks that are formed square and finished for the traffic they will carry. In both cases the work starts the same way: a compacted base, steel where the load calls for it, and joints laid out before the pour.",
                    ],
                },
                {
                    "h2": "Hills, creeks and where the water goes",
                    "paras": [
                        "Douglas County is hilly and cut by creeks. The Chattahoochee River runs along the county’s southeastern edge, and Sweetwater Creek State Park sits inside the county. Plenty of Douglasville lots are not flat, and a driveway that climbs from the street or a patio on a back slope needs the grade worked out before any concrete arrives, so water drains away from the house instead of under the slab.",
                        "On a steep lot, a retaining wall can turn a slope into level ground for a patio, and a sitting wall or fire pit can finish the space. Where the yard is flatter, stamped and colored concrete gives a patio the look of stone or slate in one continuous pour.",
                    ],
                },
                {
                    "h2": "Who handles permits in Douglasville",
                    "paras": [
                        "Addresses inside the city limits generally go through the City of Douglasville; addresses outside them go through Douglas County. A Douglasville mailing address does not always mean you are in the city, so check first. A driveway that connects to a state route, such as Highway 92, also involves GDOT.",
                        "If you are an owner or general contractor with plans for a commercial slab or pad, send them over with the size, the expected load and your schedule. We will go through forming, base, steel and finish with you, and set the pour date by the forecast, since heat, storms and freezes all affect how concrete sets.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Douglasville driveways often climb from the street, so the grade and drainage get planned before the base goes in.",
                "patios": "A back patio on a Douglasville lot needs a pitch that moves storm water away from the foundation on hilly ground.",
                "stamped-colored-concrete": "On flatter yards, stamped and colored concrete gives a patio a stone or slate look without laying individual pieces.",
                "concrete-slabs": "Businesses along the I-20 corridor need slabs and equipment pads formed square and built for their load.",
                "retaining-walls-fire-pits": "A retaining wall can level a sloped Douglas County backyard, and a sitting wall and fire pit finish it.",
            },
            "faqs": [
                {
                    "q": "Is my Douglasville address in the city or the county?",
                    "a": "Not always the city. Many homes with a Douglasville mailing address are in unincorporated Douglas County. The city or the county can confirm which office handles permits for your property, and that is worth knowing before a driveway or slab project starts.",
                },
                {
                    "q": "Do you pour commercial slabs in Douglasville?",
                    "a": "Yes. R&A does residential and commercial concrete. Send the plans or a description of the slab or pad, and we will go over base, thickness, reinforcement and finish for the use it will see.",
                },
                {
                    "q": "What can I do with a sloped backyard?",
                    "a": "A retaining wall can hold back the slope and create level ground for a patio. The wall, the drainage behind it and the patio are planned together so water has a path out.",
                },
            ],
        },
        "es": {
            "title": "Concreto en Douglasville, GA: entradas, patios y losas | R&A",
            "description": "R&A Concrete hace entradas de autos, patios, concreto estampado y losas comerciales en Douglasville y el condado de Douglas, GA, desde Dallas, en Paulding.",
            "h1": "Contratista de concreto para Douglasville y el condado de Douglas",
            "lede": "Douglasville es la sede del condado de Douglas y se extiende a lo largo de la I-20, al oeste de Atlanta. R&A Concrete baja desde Dallas para hacer entradas de autos, patios y losas para casas y negocios.",
            "sections": [
                {
                    "h2": "Sede del condado sobre la I-20",
                    "paras": [
                        "Douglasville creció alrededor de su centro histórico y luego se extendió a lo largo de la carretera interestatal 20, con comercios cerca de Arbor Place y fraccionamientos al norte y al sur de la carretera. La carretera 92 sale hacia el norte rumbo a Hiram y el condado de Paulding, de donde viene R&A.",
                        "Eso genera dos tipos de trabajo. Los propietarios quieren entradas de autos, patios y caminos que resistan la arcilla y las lluvias fuertes. Los negocios a lo largo de la carretera necesitan losas, bases y banquetas cimbradas a escuadra y terminadas para el tráfico que van a recibir.",
                    ],
                },
                {
                    "h2": "Lomas, arroyos y el camino del agua",
                    "paras": [
                        "El condado de Douglas tiene lomas y muchos arroyos. El río Chattahoochee corre por la orilla sureste del condado, y el parque estatal Sweetwater Creek está dentro del condado. Muchos terrenos en Douglasville no son planos: una entrada de autos que sube desde la calle o un patio en una pendiente necesita la nivelación resuelta antes del colado, para que el agua se aleje de la casa y no pase debajo de la losa.",
                        "En un terreno inclinado, un muro de contención puede crear espacio plano para un patio, y un muro para sentarse o una fogata lo completan. Donde el jardín es más plano, el concreto estampado y de color le da al patio el aspecto de piedra o pizarra en un solo colado.",
                    ],
                },
                {
                    "h2": "¿Quién da los permisos en Douglasville?",
                    "paras": [
                        "Las direcciones dentro de la ciudad generalmente tramitan con la ciudad de Douglasville; las de fuera, con el condado de Douglas. Tener Douglasville en la dirección no siempre significa estar dentro de la ciudad, así que conviene confirmarlo. Una entrada de autos que se conecta a una carretera estatal, como la 92, también involucra al GDOT.",
                        "Si usted es dueño o contratista general con planos para una losa o base comercial, envíenos el tamaño, la carga esperada y su calendario. Revisamos con usted la cimbra, la base, el acero y el acabado, y fijamos la fecha del colado según el pronóstico.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "En Douglasville muchas entradas de autos suben desde la calle, así que la pendiente y el drenaje se planean antes de poner la base.",
                "patios": "Un patio trasero en terreno de lomas necesita una pendiente que aleje el agua de lluvia de los cimientos.",
                "stamped-colored-concrete": "En jardines más planos, el concreto estampado y de color da aspecto de piedra o pizarra sin colocar piezas sueltas.",
                "concrete-slabs": "Los negocios sobre la I-20 necesitan losas y bases para equipo cimbradas a escuadra y hechas para su carga.",
                "retaining-walls-fire-pits": "Un muro de contención puede nivelar un patio inclinado, y un muro para sentarse con fogata lo termina.",
            },
            "faqs": [
                {
                    "q": "¿Mi dirección de Douglasville está en la ciudad o en el condado?",
                    "a": "No siempre en la ciudad. Muchas casas con dirección de Douglasville están en zona no incorporada del condado de Douglas. La ciudad o el condado pueden confirmar qué oficina da los permisos para su propiedad; conviene saberlo antes de empezar una entrada de autos o una losa.",
                },
                {
                    "q": "¿Hacen losas comerciales en Douglasville?",
                    "a": "Sí. R&A hace concreto residencial y comercial. Envíe los planos o una descripción de la losa o base, y revisamos la base, el grosor, el refuerzo y el acabado según el uso que tendrá.",
                },
                {
                    "q": "¿Qué puedo hacer con un patio trasero inclinado?",
                    "a": "Un muro de contención puede detener la pendiente y crear espacio plano para un patio. El muro, el drenaje detrás de él y el patio se planean juntos para que el agua tenga salida.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Marietta
    {
        "slug": "marietta",
        "name": "Marietta",
        "county": "Cobb",
        "nearby": ["kennesaw", "powder-springs", "acworth"],
        "services": ["driveways", "sidewalks-walkways", "stamped-colored-concrete", "patios", "hardscape-pavers"],
        "en": {
            "title": "Marietta, GA Concrete Driveways & Stamped Patios | R&A",
            "description": "Driveway and walkway replacements, patios, stamped concrete and pavers in Marietta, the Cobb County seat. R&A Concrete comes east from Paulding County.",
            "h1": "Concrete Contractor in Marietta, from the Square to the Suburbs",
            "lede": "Marietta is the Cobb County seat, an old town with a historic square at its center and decades of neighborhoods around it. R&A Concrete comes east from Paulding County to pour driveways, walks and patios here.",
            "sections": [
                {
                    "h2": "Old streets and newer subdivisions",
                    "paras": [
                        "Close to Marietta Square, many homes are older, with narrow driveways, front walks that tree roots have heaved and steps that have settled. Farther out, the city and the unincorporated Marietta area fill with subdivisions built over many decades, each with its own style of driveway and patio.",
                        "Replacement work is a big part of concrete here. A driveway that has cracked and sunk, or a front walk that roots have lifted, usually needs to be rebuilt on a new base rather than patched. Where a mature tree sits close to the walk, the layout and the base deserve extra thought before anything is formed.",
                    ],
                },
                {
                    "h2": "Matching the finish to the house",
                    "paras": [
                        "On older Marietta homes, a plain broom finish with clean, square edges often suits the house best. On other properties, stamped and colored concrete or pavers give a patio or walk the look of stone, slate or brick. We talk through the finish with you before the forms go up.",
                        "Kennesaw Mountain rises on the northwest side of town, and much of the ground around Marietta rolls, with backyards that fall away from the house. A patio on that kind of lot needs the right pitch and a drainage plan so water runs off the surface and away from the foundation, not back toward it.",
                    ],
                },
                {
                    "h2": "City of Marietta or Cobb County",
                    "paras": [
                        "The City of Marietta handles permits inside its limits, and Cobb County handles unincorporated areas, which include many homes with a Marietta mailing address. Check with the right office before a driveway or walk is replaced. If your home is in or near one of Marietta’s historic districts, ask the city whether that affects your project.",
                        "A driveway that connects to a state route also involves GDOT. As for the weather, Marietta gets the same hot, humid summers and pop-up storms as the rest of the metro, so we set pour dates by the forecast and keep fresh concrete curing slowly instead of baking dry.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Many Marietta driveways near the Square are narrow and older, and a replacement starts with a new compacted base.",
                "sidewalks-walkways": "Front walks lifted by mature tree roots are common in older Marietta neighborhoods, and a rebuilt walk needs even transitions at the steps and driveway.",
                "stamped-colored-concrete": "Stamped and colored concrete can give a Marietta patio a stone or brick look that fits the house.",
                "patios": "Backyards that fall away from the house need a patio pitched and drained so water moves away from the foundation.",
                "hardscape-pavers": "Paver walks and borders suit homes where a traditional brick or stone look matters.",
            },
            "faqs": [
                {
                    "q": "Who issues permits for concrete work in Marietta?",
                    "a": "Inside the city limits, the City of Marietta; in unincorporated areas, Cobb County. A Marietta mailing address alone does not tell you which, so confirm with the city or county before work starts.",
                },
                {
                    "q": "Can you replace a front walk that tree roots have lifted?",
                    "a": "Yes. Sidewalk and walkway replacements are part of our work. The new walk goes down on a compacted base, and we look at where the tree is before setting the layout.",
                },
                {
                    "q": "Will stamped concrete look right on an older Marietta home?",
                    "a": "It can. Pattern and color choices run from subtle to bold. For some older homes a plain broom finish with a clean border fits better, and we will tell you honestly which way we would lean.",
                },
            ],
        },
        "es": {
            "title": "Entradas de autos y concreto estampado en Marietta, GA | R&A",
            "description": "Reemplazo de entradas de autos y caminos, patios, concreto estampado y adoquines en Marietta, sede del condado de Cobb. R&A Concrete viene desde Paulding.",
            "h1": "Contratista de concreto en Marietta, de la plaza a los fraccionamientos",
            "lede": "Marietta es la sede del condado de Cobb, una ciudad antigua con una plaza histórica en el centro y décadas de colonias a su alrededor. R&A Concrete viene desde el condado de Paulding para hacer entradas de autos, caminos y patios.",
            "sections": [
                {
                    "h2": "Calles antiguas y fraccionamientos nuevos",
                    "paras": [
                        "Cerca de la plaza de Marietta muchas casas son antiguas, con entradas de autos angostas, caminos al frente levantados por raíces y escalones hundidos. Más afuera, la ciudad y la zona no incorporada de Marietta están llenas de fraccionamientos de distintas épocas, cada uno con su estilo de entrada y patio.",
                        "Aquí el reemplazo es una parte importante del trabajo. Una entrada agrietada y hundida, o un camino levantado por raíces, normalmente se tiene que rehacer sobre una base nueva en lugar de parcharse. Cuando hay un árbol grande cerca, el trazo y la base se piensan con cuidado antes de cimbrar.",
                    ],
                },
                {
                    "h2": "Un acabado que vaya con la casa",
                    "paras": [
                        "En las casas antiguas de Marietta, un acabado escobillado sencillo con orillas limpias y a escuadra suele verse mejor. En otras propiedades, el concreto estampado y de color o los adoquines le dan a un patio o camino el aspecto de piedra, pizarra o ladrillo. Platicamos el acabado con usted antes de poner la cimbra.",
                        "El monte Kennesaw se levanta al noroeste de la ciudad, y gran parte del terreno de Marietta tiene lomas, con jardines que bajan desde la casa. Un patio en ese tipo de terreno necesita la pendiente correcta y un plan de drenaje para que el agua se aleje de los cimientos.",
                    ],
                },
                {
                    "h2": "¿Ciudad de Marietta o condado de Cobb?",
                    "paras": [
                        "La ciudad de Marietta da los permisos dentro de sus límites, y el condado de Cobb en las zonas no incorporadas, que incluyen muchas casas con dirección de Marietta. Confirme con la oficina correcta antes de reemplazar una entrada o un camino. Si su casa está en uno de los distritos históricos de Marietta o cerca, pregunte a la ciudad si eso afecta su proyecto.",
                        "Una entrada de autos que se conecta a una carretera estatal también involucra al GDOT. En cuanto al clima, fijamos la fecha del colado según el pronóstico y cuidamos que el concreto fresco fragüe despacio, sin secarse con el calor.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Muchas entradas de autos cerca de la plaza son angostas y antiguas, y un reemplazo empieza con una base compactada nueva.",
                "sidewalks-walkways": "En las colonias antiguas de Marietta es común ver caminos levantados por raíces; uno nuevo necesita transiciones parejas en escalones y entrada.",
                "stamped-colored-concrete": "El concreto estampado y de color puede darle a un patio en Marietta un aspecto de piedra o ladrillo que va con la casa.",
                "patios": "Los jardines que bajan desde la casa necesitan un patio con pendiente y drenaje que alejen el agua de los cimientos.",
                "hardscape-pavers": "Los caminos y bordes de adoquín van bien en casas donde importa un aspecto tradicional de ladrillo o piedra.",
            },
            "faqs": [
                {
                    "q": "¿Quién da los permisos para concreto en Marietta?",
                    "a": "Dentro de la ciudad, la ciudad de Marietta; en zonas no incorporadas, el condado de Cobb. La dirección postal no basta para saberlo, así que confirme con la ciudad o el condado antes de empezar.",
                },
                {
                    "q": "¿Pueden reemplazar un camino al frente levantado por raíces?",
                    "a": "Sí. El reemplazo de banquetas y caminos es parte de nuestro trabajo. El camino nuevo va sobre una base compactada, y revisamos dónde está el árbol antes de definir el trazo.",
                },
                {
                    "q": "¿El concreto estampado se ve bien en una casa antigua de Marietta?",
                    "a": "Puede verse bien. Hay diseños y colores discretos y otros más llamativos. En algunas casas antiguas queda mejor un acabado escobillado con un borde limpio, y le diremos con honestidad qué recomendaríamos.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Kennesaw
    {
        "slug": "kennesaw",
        "name": "Kennesaw",
        "county": "Cobb",
        "nearby": ["marietta", "acworth", "woodstock"],
        "services": ["patios", "concrete-slabs", "driveways", "stamped-colored-concrete", "retaining-walls-fire-pits"],
        "en": {
            "title": "Concrete Patios, Slabs & Driveways in Kennesaw, GA | R&A",
            "description": "Backyard patios, shed and workshop slabs, driveways and retaining walls in Kennesaw, GA, built by R&A Concrete on north Cobb clay. Se habla español.",
            "h1": "Kennesaw Concrete Contractor for Patios, Slabs and Driveways",
            "lede": "Kennesaw sits along I-75 in north Cobb County, below Kennesaw Mountain. R&A Concrete travels east from Dallas to build patios, slabs and driveways for Kennesaw homes and businesses.",
            "sections": [
                {
                    "h2": "A mountain, a university and a lot of rooftops",
                    "paras": [
                        "Kennesaw has a small historic downtown along the railroad, home to the Southern Museum of Civil War and Locomotive History, and it is home to Kennesaw State University’s main campus. Around them, subdivisions spread out in every direction, along with the shopping and businesses near Town Center.",
                        "Most Kennesaw homes are in neighborhoods built over the last few decades, so the projects that fit are additions to what is already there: a patio off the back of the house, a driveway widened for another car, or a slab for a shed or workshop in the backyard. Each one has to tie in with concrete that is already there, so we match grades and set a clean joint where new meets old.",
                    ],
                },
                {
                    "h2": "Building on the slopes around the mountain",
                    "paras": [
                        "The land around Kennesaw Mountain is far from flat in many places, and plenty of backyards drop off behind the house. A patio there may need a retaining wall to make level ground, or steps down to the yard. A sitting wall along the edge of a raised patio doubles as seating, and a fire pit gives the space a center.",
                        "Under all of it is the same red clay found across Cobb County. We compact the subgrade, build a gravel base, set steel where the job needs it, and cut control joints at a spacing suited to the slab. Kennesaw summers are hot and humid, so curing gets attention: concrete that dries too fast is weaker at the surface.",
                    ],
                },
                {
                    "h2": "Permits: the city or Cobb County",
                    "paras": [
                        "Inside the city limits, Kennesaw handles permits and inspections; outside them, it is Cobb County. The line can be hard to see on the ground, since city and county neighborhoods sit side by side. A quick call to the right office before a slab or driveway job saves trouble later.",
                        "If your neighborhood has an HOA, it may want to approve a new patio, a driveway extension or a stamped color before work starts. Bring us the guidelines and we will plan the job to fit them, from the finish to the edge detail.",
                    ],
                },
            ],
            "service_notes": {
                "patios": "Kennesaw backyards that drop off behind the house often need a patio planned together with steps or a wall.",
                "concrete-slabs": "Shed and workshop slabs are a natural addition to established Kennesaw lots, formed square and reinforced for the load.",
                "driveways": "Widening a subdivision driveway for another car is a straightforward way to add parking on a Kennesaw lot.",
                "stamped-colored-concrete": "Stamped and colored concrete can dress up a back patio within HOA color guidelines.",
                "retaining-walls-fire-pits": "Retaining walls level sloped yards near the mountain, and sitting walls and fire pits finish the patio on top.",
            },
            "faqs": [
                {
                    "q": "Do I need a permit for a backyard slab in Kennesaw?",
                    "a": "It depends on the size and use of the slab and on whether you are in the City of Kennesaw or unincorporated Cobb County. Ask the city or the county with your project details before work starts.",
                },
                {
                    "q": "Can you build a shed or workshop slab in my backyard?",
                    "a": "Yes. Shed, workshop and garage slabs are part of our slab work. We form it square, build a compacted base and reinforce it for the load it will carry. Tell us the building size and whether a concrete truck can reach the backyard.",
                },
                {
                    "q": "Is a retaining wall worth it under a new patio?",
                    "a": "On a lot that drops away from the house, it often is. A wall can create level ground, but it needs drainage behind it to work. We look at the slope and talk through options before suggesting one.",
                },
            ],
        },
        "es": {
            "title": "Patios, losas y entradas de autos en Kennesaw, GA | R&A",
            "description": "Patios, losas para bodega y taller, entradas de autos y muros de contención en Kennesaw, GA, hechos por R&A Concrete sobre la arcilla del norte de Cobb.",
            "h1": "Contratista de concreto en Kennesaw para patios, losas y entradas",
            "lede": "Kennesaw está sobre la I-75, en el norte del condado de Cobb, al pie del monte Kennesaw. R&A Concrete viaja desde Dallas para hacer patios, losas y entradas de autos para casas y negocios.",
            "sections": [
                {
                    "h2": "Un monte, una universidad y muchas casas",
                    "paras": [
                        "Kennesaw tiene un pequeño centro histórico junto a las vías del tren, donde está el Southern Museum of Civil War and Locomotive History, y el campus principal de Kennesaw State University. Alrededor hay fraccionamientos en todas direcciones, además de los comercios cerca de Town Center.",
                        "La mayoría de las casas están en colonias construidas en las últimas décadas, así que los proyectos que más encajan son mejoras a lo que ya existe: un patio en la parte trasera, una entrada de autos más ancha para otro carro o una losa para una bodega o un taller en el jardín.",
                    ],
                },
                {
                    "h2": "Construir en las pendientes del monte",
                    "paras": [
                        "Alrededor del monte Kennesaw el terreno está lejos de ser plano en muchas partes, y muchos jardines bajan detrás de la casa. Un patio ahí puede necesitar un muro de contención para crear espacio plano, o escalones hacia el jardín. Un muro para sentarse en la orilla de un patio elevado sirve de asiento, y una fogata le da un centro al espacio.",
                        "Debajo está la misma arcilla roja de todo el condado de Cobb. Compactamos el terreno, hacemos una base de grava, ponemos acero donde se necesita y cortamos juntas de control a la separación adecuada. Los veranos son calientes y húmedos, así que cuidamos el fraguado: el concreto que se seca muy rápido queda débil en la superficie.",
                    ],
                },
                {
                    "h2": "Permisos: ciudad o condado de Cobb",
                    "paras": [
                        "Dentro de la ciudad, Kennesaw se encarga de permisos e inspecciones; fuera de ella, el condado de Cobb. El límite no siempre es claro, porque colonias de la ciudad y del condado están lado a lado. Una llamada a la oficina correcta antes de una losa o una entrada de autos evita problemas.",
                        "Si su colonia tiene asociación de propietarios (HOA), puede que tenga que aprobar un patio nuevo, la ampliación de la entrada o el color del concreto estampado. Tráiganos sus reglas y planeamos el trabajo para cumplirlas.",
                    ],
                },
            ],
            "service_notes": {
                "patios": "Los jardines que bajan detrás de la casa muchas veces necesitan un patio planeado junto con escalones o un muro.",
                "concrete-slabs": "Una losa para bodega o taller es una mejora natural en los terrenos de Kennesaw, cimbrada a escuadra y reforzada para su carga.",
                "driveways": "Ampliar la entrada de autos para otro carro es una forma sencilla de ganar estacionamiento.",
                "stamped-colored-concrete": "El concreto estampado y de color puede mejorar un patio trasero dentro de los colores que permita la HOA.",
                "retaining-walls-fire-pits": "Los muros de contención nivelan los jardines inclinados cerca del monte, y los muros para sentarse y las fogatas completan el patio.",
            },
            "faqs": [
                {
                    "q": "¿Necesito permiso para una losa en el jardín en Kennesaw?",
                    "a": "Depende del tamaño y uso de la losa, y de si está en la ciudad de Kennesaw o en zona no incorporada del condado de Cobb. Pregunte a la ciudad o al condado con los detalles de su proyecto antes de empezar.",
                },
                {
                    "q": "¿Pueden hacer una losa para bodega o taller en mi jardín?",
                    "a": "Sí. Las losas para bodega, taller y garaje son parte de nuestro trabajo. La cimbramos a escuadra, hacemos una base compactada y la reforzamos para su carga. Díganos el tamaño de la construcción y si el camión de concreto puede llegar al jardín.",
                },
                {
                    "q": "¿Vale la pena un muro de contención bajo un patio nuevo?",
                    "a": "En un terreno que baja desde la casa, muchas veces sí. El muro crea espacio plano, pero necesita drenaje detrás para funcionar. Revisamos la pendiente y platicamos las opciones antes de recomendar uno.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Acworth
    {
        "slug": "acworth",
        "name": "Acworth",
        "county": "Cobb",
        "nearby": ["kennesaw", "dallas", "cartersville"],
        "services": ["patios", "retaining-walls-fire-pits", "driveways", "stamped-colored-concrete", "pool-renovations"],
        "en": {
            "title": "Acworth, GA Concrete Contractor Near Lake Allatoona | R&A",
            "description": "Patios, retaining walls, fire pits, driveways and pool-area concrete in Acworth, GA, from R&A Concrete, just up Dallas-Acworth Highway from Paulding County.",
            "h1": "Concrete Patios, Walls and Driveways in Acworth, GA",
            "lede": "Acworth sits at the north end of Cobb County, between Lake Acworth and Lake Allatoona. From Dallas, Highway 92 runs northeast into town, which makes Acworth a direct trip for R&A Concrete.",
            "sections": [
                {
                    "h2": "Two lakes and a lot of shoreline",
                    "paras": [
                        "Lake Acworth sits right beside the historic downtown, and Lake Allatoona stretches north and east of town. Water shapes a lot of Acworth: homes on wooded, sloping lots near the lakes, older houses close to downtown, and newer neighborhoods spreading out toward Kennesaw and Paulding County.",
                        "Many lake-area lots slope toward the water, and wooded lots come with roots and shade. Outdoor space on that kind of property usually means retaining walls, sitting walls and patios set into the slope, with drainage planned so runoff does not wash out the ground beside the concrete.",
                    ],
                },
                {
                    "h2": "Patios, walls and pool decks for outdoor living",
                    "paras": [
                        "With the lakes close by, outdoor living is the focus of many projects that fit Acworth properties: a patio with a fire pit, a sitting wall at the edge, or a walk down toward the yard. Stamped and colored concrete can give a patio a stone look that suits a wooded lot, while a broom finish is the practical choice where wet feet need grip.",
                        "If you have an existing pool, we can talk about renovating the concrete and hardscape around it. Tell us what you have in mind. Whatever the project, the fundamentals stay the same: compacted base, steel where needed, control joints, and a cure that is not rushed by July heat.",
                    ],
                },
                {
                    "h2": "Acworth city limits and Cobb County",
                    "paras": [
                        "The City of Acworth handles permits inside its limits; unincorporated areas around it fall under Cobb County. Check which one applies before a wall, slab or driveway project begins. Lake Allatoona is managed by the U.S. Army Corps of Engineers, so if your property borders the lake, ask about shoreline rules before planning work near the water.",
                        "Dallas-Acworth Highway is a state route, so a driveway that connects directly to it involves GDOT. For everything else, a call, a text with photos or the form gets an estimate started. Photos taken from the house looking down the slope help us see the grade, along with a rough idea of where the patio, wall or walk should go.",
                    ],
                },
            ],
            "service_notes": {
                "patios": "Patios on sloping lake-area lots in Acworth are set into the grade with drainage planned around them.",
                "retaining-walls-fire-pits": "Retaining walls turn a slope toward the lake into usable ground, and a sitting wall and fire pit make it a place to gather.",
                "driveways": "Wooded Acworth lots need a driveway base and layout that account for slope and nearby tree roots.",
                "stamped-colored-concrete": "Stamped and colored concrete gives an Acworth patio a natural stone look that suits a wooded setting.",
                "pool-renovations": "For Acworth homes with an existing pool, we renovate the concrete and hardscape around it; tell us what you have in mind.",
            },
            "faqs": [
                {
                    "q": "Who handles permits for concrete work in Acworth?",
                    "a": "The City of Acworth inside its limits, and Cobb County for unincorporated areas. If your property borders Lake Allatoona, also ask about shoreline rules before planning work near the water.",
                },
                {
                    "q": "Can you renovate the concrete around my pool?",
                    "a": "We renovate the concrete and hardscape around existing pools. Every pool area is different, so tell us what you have in mind and send photos, and we will talk it through.",
                },
                {
                    "q": "What works on a sloped lake lot?",
                    "a": "Usually a combination: a retaining wall to make level ground, a patio on top, and a plan for where the water goes. We look at the slope and the drainage first, then the finish.",
                },
            ],
        },
        "es": {
            "title": "Concreto en Acworth, GA, cerca del lago Allatoona | R&A",
            "description": "Patios, muros de contención, fogatas, entradas de autos y concreto alrededor de albercas en Acworth, GA, con R&A Concrete, por la carretera 92 desde Paulding.",
            "h1": "Patios, muros y entradas de autos de concreto en Acworth, GA",
            "lede": "Acworth está en el extremo norte del condado de Cobb, entre el lago Acworth y el lago Allatoona. Desde Dallas, la carretera 92 llega directo al pueblo, así que Acworth queda a un viaje directo para R&A Concrete.",
            "sections": [
                {
                    "h2": "Dos lagos y mucha orilla",
                    "paras": [
                        "El lago Acworth está junto al centro histórico, y el lago Allatoona se extiende al norte y al este del pueblo. El agua define mucho de Acworth: casas en terrenos boscosos e inclinados cerca de los lagos, casas antiguas cerca del centro y colonias más nuevas hacia Kennesaw y el condado de Paulding.",
                        "Muchos terrenos cerca del lago bajan hacia el agua, y los terrenos con árboles traen raíces y sombra. En ese tipo de propiedad, el espacio exterior normalmente lleva muros de contención, muros para sentarse y patios acomodados en la pendiente, con un drenaje planeado para que el agua no deslave la tierra junto al concreto.",
                    ],
                },
                {
                    "h2": "Patios, muros y albercas para disfrutar afuera",
                    "paras": [
                        "Con los lagos tan cerca, muchos proyectos en Acworth giran en torno a la vida al aire libre: un patio con fogata, un muro para sentarse en la orilla o un camino hacia el jardín. El concreto estampado y de color da un aspecto de piedra que va con un terreno boscoso, y el acabado escobillado es la opción práctica donde los pies mojados necesitan agarre.",
                        "Si tiene una alberca, podemos platicar sobre la renovación del concreto y el hardscape a su alrededor. Cuéntenos lo que tiene en mente. En cualquier proyecto, lo básico no cambia: base compactada, acero donde se necesita, juntas de control y un fraguado que no se apresure con el calor de julio.",
                    ],
                },
                {
                    "h2": "Ciudad de Acworth y condado de Cobb",
                    "paras": [
                        "La ciudad de Acworth da los permisos dentro de sus límites; las zonas no incorporadas alrededor corresponden al condado de Cobb. Confirme cuál aplica antes de empezar un muro, una losa o una entrada de autos. El lago Allatoona lo administra el Cuerpo de Ingenieros del Ejército de EE. UU., así que si su propiedad colinda con el lago, pregunte por las reglas de la orilla antes de planear trabajo cerca del agua.",
                        "La carretera Dallas-Acworth es estatal, así que una entrada de autos conectada directamente a ella involucra al GDOT.",
                    ],
                },
            ],
            "service_notes": {
                "patios": "Los patios en terrenos inclinados cerca del lago se acomodan en la pendiente con el drenaje planeado alrededor.",
                "retaining-walls-fire-pits": "Los muros de contención convierten una pendiente hacia el lago en espacio útil, y un muro para sentarse con fogata lo vuelve un lugar de reunión.",
                "driveways": "En los terrenos boscosos de Acworth, la base y el trazo de la entrada de autos toman en cuenta la pendiente y las raíces.",
                "stamped-colored-concrete": "El concreto estampado y de color da a un patio un aspecto de piedra natural que va con el bosque.",
                "pool-renovations": "Para casas con alberca, renovamos el concreto y el hardscape a su alrededor; cuéntenos lo que tiene en mente.",
            },
            "faqs": [
                {
                    "q": "¿Quién da los permisos para concreto en Acworth?",
                    "a": "La ciudad de Acworth dentro de sus límites, y el condado de Cobb en las zonas no incorporadas. Si su propiedad colinda con el lago Allatoona, pregunte también por las reglas de la orilla antes de planear trabajo cerca del agua.",
                },
                {
                    "q": "¿Pueden renovar el concreto alrededor de mi alberca?",
                    "a": "Renovamos el concreto y el hardscape alrededor de albercas existentes. Cada caso es distinto, así que cuéntenos lo que tiene en mente y mándenos fotos para platicarlo.",
                },
                {
                    "q": "¿Qué funciona en un terreno inclinado junto al lago?",
                    "a": "Normalmente una combinación: un muro de contención para crear espacio plano, un patio encima y un plan para el agua. Primero revisamos la pendiente y el drenaje, y después el acabado.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Woodstock
    {
        "slug": "woodstock",
        "name": "Woodstock",
        "county": "Cherokee",
        "nearby": ["acworth", "kennesaw", "marietta"],
        "services": ["driveways", "sidewalks-walkways", "hardscape-pavers", "patios", "retaining-walls-fire-pits"],
        "en": {
            "title": "Woodstock, GA Concrete & Hardscape Contractor | R&A",
            "description": "Driveways, front walks, paver patios, retaining walls and fire pits in Woodstock and southern Cherokee County, GA, from R&A Concrete. Se habla español.",
            "h1": "Concrete Contractor Serving Woodstock and Cherokee County",
            "lede": "Woodstock is in southern Cherokee County, along I-575 north of Marietta. It is one of the longer trips east for R&A Concrete out of Dallas, and we make it for driveways, walks, patios and hardscape.",
            "sections": [
                {
                    "h2": "Cherokee County, not Cobb",
                    "paras": [
                        "Woodstock is the first city you reach in Cherokee County heading north from Cobb on I-575. It has a walkable historic downtown, Towne Lake and other large planned communities, and plenty of newer subdivisions on rolling, wooded land, with Lake Allatoona to the west. Highway 92 runs through town on its way from Acworth.",
                        "Because Woodstock is in Cherokee County, permits go through different offices than in the nearby Cobb towns. Inside Woodstock city limits, the city handles them; in unincorporated areas, Cherokee County does.",
                    ],
                },
                {
                    "h2": "Neighborhood driveways and front walks",
                    "paras": [
                        "Many Woodstock homes sit in neighborhoods with sidewalks, HOA guidelines and driveways that meet a shared street. New driveways, extensions and walkway replacements need to tie in cleanly at the curb and at the existing walk, with even transitions so no edge becomes a trip hazard.",
                        "Rolling lots bring water with them. A driveway that runs downhill toward a garage needs a plan to keep runoff out, and a walk across a slope needs to shed water rather than hold it. We set the grade and build the base before the concrete truck shows up, because no finish can fix a base that was rushed.",
                    ],
                },
                {
                    "h2": "Pavers, walls and backyard space",
                    "paras": [
                        "Wooded Woodstock backyards lend themselves to hardscape: a paver patio, a sitting wall at its edge, and a fire pit in the middle. Where the yard drops off behind the house, a retaining wall can create flat ground first, with drainage behind it so the wall is not holding back wet clay.",
                        "Pavers and poured concrete each have a place. Pavers are laid as individual units and suit curved borders and garden walks; concrete gives one continuous surface with control joints, in a broom, stamped or colored finish. We can talk through both for your yard.",
                        "Clay soil, summer heat and the occasional winter freeze are the same here as in Paulding County, so base prep, steel where needed and a careful cure go into every Woodstock job.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Woodstock driveways often meet a shared neighborhood street, so new work and extensions need a clean tie-in at the curb.",
                "sidewalks-walkways": "Front walks in Woodstock neighborhoods need even transitions to the driveway and the existing sidewalk.",
                "hardscape-pavers": "Paver patios and curved garden walks suit wooded Woodstock backyards.",
                "patios": "A poured patio gives a Woodstock backyard one continuous surface in a broom, stamped or colored finish.",
                "retaining-walls-fire-pits": "On rolling Cherokee County lots, a retaining wall can create flat ground for a patio, finished with a sitting wall and fire pit.",
            },
            "faqs": [
                {
                    "q": "Does Cherokee County or the city handle my permit in Woodstock?",
                    "a": "Inside Woodstock city limits, the City of Woodstock; outside them, Cherokee County. Confirm with the right office before work starts, especially for driveway changes that reach the street.",
                },
                {
                    "q": "Will my HOA need to approve a new driveway or patio?",
                    "a": "Many Woodstock neighborhoods have HOA guidelines for exterior changes. Check yours and send them to us, and we will plan the materials, finish and color to fit.",
                },
                {
                    "q": "Should I choose pavers or stamped concrete?",
                    "a": "Both can give a patio or walk a stone or brick look. Pavers are individual units that can be lifted and reset; stamped concrete is one continuous slab with pattern and color pressed in. We will talk through which fits your yard and your plans.",
                },
            ],
        },
        "es": {
            "title": "Concreto y hardscape en Woodstock, GA | R&A Concrete",
            "description": "Entradas de autos, caminos, patios de adoquín, muros de contención y fogatas en Woodstock y el sur del condado de Cherokee, GA, con R&A Concrete.",
            "h1": "Contratista de concreto en Woodstock y el condado de Cherokee",
            "lede": "Woodstock está en el sur del condado de Cherokee, sobre la I-575, al norte de Marietta. Es uno de los viajes más largos para R&A Concrete desde Dallas, y lo hacemos para entradas de autos, caminos, patios y hardscape.",
            "sections": [
                {
                    "h2": "Condado de Cherokee, no Cobb",
                    "paras": [
                        "Woodstock es la primera ciudad del condado de Cherokee que se encuentra al subir desde Cobb por la I-575. Tiene un centro histórico para caminar, Towne Lake y otras comunidades planeadas, y muchos fraccionamientos nuevos en terreno ondulado y boscoso, con el lago Allatoona al oeste. La carretera 92 cruza el pueblo desde Acworth.",
                        "Como Woodstock está en el condado de Cherokee, los permisos se tramitan en oficinas distintas a las de los pueblos de Cobb. Dentro de la ciudad, los da la ciudad de Woodstock; en zonas no incorporadas, el condado de Cherokee.",
                    ],
                },
                {
                    "h2": "Entradas de autos y caminos en las colonias",
                    "paras": [
                        "Muchas casas de Woodstock están en colonias con banquetas, reglas de HOA y entradas de autos que dan a una calle compartida. Las entradas nuevas, las ampliaciones y el reemplazo de caminos deben unirse limpio con la guarnición y la banqueta existente, con transiciones parejas para que ninguna orilla haga tropezar.",
                        "Los terrenos ondulados traen agua. Una entrada que baja hacia el garaje necesita un plan para que el agua no entre, y un camino en pendiente debe escurrir el agua en vez de retenerla. Dejamos lista la nivelación y la base antes de que llegue el camión de concreto.",
                    ],
                },
                {
                    "h2": "Adoquines, muros y el jardín trasero",
                    "paras": [
                        "Los jardines boscosos de Woodstock se prestan para el hardscape: un patio de adoquín, un muro para sentarse en la orilla y una fogata al centro. Donde el jardín baja detrás de la casa, un muro de contención puede crear primero el espacio plano, con drenaje detrás para que no cargue arcilla mojada.",
                        "Los adoquines y el concreto colado tienen cada uno su lugar. Los adoquines son piezas individuales y van bien en bordes curvos y caminos de jardín; el concreto da una sola superficie con juntas de control, con acabado escobillado, estampado o de color. Podemos platicar las dos opciones para su jardín.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "En Woodstock las entradas de autos suelen dar a una calle compartida, así que las nuevas y las ampliaciones deben unirse limpio con la guarnición.",
                "sidewalks-walkways": "Los caminos al frente en las colonias de Woodstock necesitan transiciones parejas con la entrada y la banqueta existente.",
                "hardscape-pavers": "Los patios de adoquín y los caminos curvos de jardín van bien con los jardines boscosos de Woodstock.",
                "patios": "Un patio de concreto colado da una sola superficie, con acabado escobillado, estampado o de color.",
                "retaining-walls-fire-pits": "En los terrenos ondulados de Cherokee, un muro de contención crea espacio plano para un patio, con muro para sentarse y fogata.",
            },
            "faqs": [
                {
                    "q": "¿El condado de Cherokee o la ciudad da mi permiso en Woodstock?",
                    "a": "Dentro de la ciudad, la ciudad de Woodstock; fuera de ella, el condado de Cherokee. Confirme con la oficina correcta antes de empezar, sobre todo si el cambio en la entrada de autos llega a la calle.",
                },
                {
                    "q": "¿Mi HOA tiene que aprobar una entrada de autos o un patio nuevo?",
                    "a": "Muchas colonias de Woodstock tienen reglas de HOA para cambios exteriores. Revise las suyas y envíenoslas, y planeamos materiales, acabado y color para cumplirlas.",
                },
                {
                    "q": "¿Qué conviene más, adoquines o concreto estampado?",
                    "a": "Los dos pueden dar aspecto de piedra o ladrillo. Los adoquines son piezas individuales que se pueden levantar y volver a colocar; el concreto estampado es una sola losa con diseño y color. Le ayudamos a ver cuál va mejor con su jardín y sus planes.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Atlanta
    {
        "slug": "atlanta",
        "name": "Atlanta",
        "county": "Fulton and DeKalb",
        "nearby": ["marietta", "douglasville", "powder-springs"],
        "services": ["driveways", "sidewalks-walkways", "patios", "concrete-slabs", "stamped-colored-concrete"],
        "en": {
            "title": "Atlanta Concrete Contractor: Driveways, Walks, Slabs | R&A",
            "description": "Driveways, walkways, patios and residential or commercial slabs in Atlanta, GA, by R&A Concrete, coming east from Paulding County. Se habla español.",
            "h1": "Concrete Work in Atlanta, from Intown Lots to Commercial Slabs",
            "lede": "Atlanta is the farthest east R&A Concrete travels from our base in Dallas, in Paulding County. We make the trip for driveways, walks, patios and slabs at homes and businesses across the city.",
            "sections": [
                {
                    "h2": "A big city across two counties",
                    "paras": [
                        "The City of Atlanta is mostly in Fulton County, with part of it in DeKalb County, and the Chattahoochee River runs along its northwest side. Inside the city, housing changes block by block: older bungalows and cottages on narrow lots, mid-century ranches, newer infill homes and townhomes, and commercial buildings in between.",
                        "Older intown lots bring their own challenges: tight access for a concrete truck, narrow side yards, mature trees whose roots have lifted walks and driveways, and old concrete that has settled unevenly. Planning access and the pour sequence is part of the job before anything is formed.",
                    ],
                },
                {
                    "h2": "Driveways and walks on tight lots",
                    "paras": [
                        "On a narrow lot, the driveway is often a single strip from the street to the side or back of the house, with a walk to the front door. Rebuilding either one starts with the base. Atlanta sits on the same red clay as the rest of the metro, so a compacted gravel base and the right pitch keep water moving off the surface and away from the foundation.",
                        "Where a large tree sits close to the driveway or walk, the layout and base deserve a hard look before work starts. If the tree matters to you, talk with an arborist, and we will plan the concrete around what they advise. Control joints are cut so the slab has a place to crack as roots and clay move over the years.",
                    ],
                },
                {
                    "h2": "Permits inside and outside the city",
                    "paras": [
                        "Plenty of addresses that say Atlanta are not in the City of Atlanta at all. They may be in another city or on unincorporated county land, and each has its own permit office. Confirm which one covers your property before a driveway, slab or walk project begins.",
                        "For commercial slabs and pads, send plans or a description of the size, the use and the schedule. Summer pours are planned around heat and afternoon storms, and every pour date depends on the forecast, which matters more on a longer trip from Paulding County.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Narrow intown Atlanta lots often have a single-strip driveway, and a replacement depends on access for the concrete truck.",
                "sidewalks-walkways": "Front walks lifted by mature tree roots are common in older Atlanta neighborhoods and need a new base and careful layout.",
                "patios": "A back patio makes the most of a small intown yard when it is sized for what you will actually put on it.",
                "concrete-slabs": "Commercial slabs and pads across the city are formed square and built for the load they carry.",
                "stamped-colored-concrete": "Stamped and colored concrete can give a small Atlanta patio or walk the look of stone or brick.",
            },
            "faqs": [
                {
                    "q": "How do I know if I need a City of Atlanta permit?",
                    "a": "First confirm your property is inside the City of Atlanta, since many Atlanta mailing addresses are in other cities or on unincorporated county land. Then ask that office what your driveway, walk or slab project needs.",
                },
                {
                    "q": "Do you really work in Atlanta from Dallas, GA?",
                    "a": "Yes. Atlanta is on our service list. It is the farthest east we travel, so send the address up front and we will talk through scheduling.",
                },
                {
                    "q": "Can you work on a lot with tight access?",
                    "a": "Often, yes. Tell us how wide the access is and send photos of the area. Narrow side yards and tight driveways change how the concrete gets placed, and we plan for that before the pour.",
                },
            ],
        },
        "es": {
            "title": "Contratista de concreto en Atlanta: entradas, caminos y losas",
            "description": "Entradas de autos, caminos, patios y losas residenciales o comerciales en Atlanta, GA, con R&A Concrete, que viene desde el condado de Paulding.",
            "h1": "Concreto en Atlanta, de terrenos céntricos a losas comerciales",
            "lede": "Atlanta es el punto más al este al que viaja R&A Concrete desde nuestra base en Dallas, en el condado de Paulding. Hacemos el viaje para entradas de autos, caminos, patios y losas en casas y negocios de toda la ciudad.",
            "sections": [
                {
                    "h2": "Una gran ciudad en dos condados",
                    "paras": [
                        "La ciudad de Atlanta está mayormente en el condado de Fulton, con una parte en el condado de DeKalb, y el río Chattahoochee corre por su lado noroeste. Dentro de la ciudad, las casas cambian de cuadra en cuadra: bungalows y casitas antiguas en terrenos angostos, casas de un piso de mediados de siglo, casas nuevas y townhomes, y edificios comerciales entre ellas.",
                        "Los terrenos céntricos antiguos tienen sus propios retos: poco acceso para el camión de concreto, pasillos laterales angostos, árboles grandes cuyas raíces levantaron caminos y entradas, y concreto viejo hundido de forma dispareja. Planear el acceso y el orden del colado es parte del trabajo antes de cimbrar.",
                    ],
                },
                {
                    "h2": "Entradas de autos y caminos en terrenos angostos",
                    "paras": [
                        "En un terreno angosto, la entrada de autos suele ser una sola franja de la calle al costado o la parte trasera de la casa, con un camino a la puerta. Rehacer cualquiera de los dos empieza por la base. Atlanta está sobre la misma arcilla roja que el resto del área, así que una base de grava compactada y la pendiente correcta alejan el agua de la superficie y de los cimientos.",
                        "Cuando hay un árbol grande cerca de la entrada o del camino, el trazo y la base se revisan con cuidado antes de empezar. Si el árbol le importa, consulte a un arbolista y planeamos el concreto según lo que recomiende.",
                    ],
                },
                {
                    "h2": "Permisos dentro y fuera de la ciudad",
                    "paras": [
                        "Muchas direcciones que dicen Atlanta no están en la ciudad de Atlanta. Pueden estar en otra ciudad o en zona no incorporada del condado, y cada una tiene su propia oficina de permisos. Confirme cuál corresponde a su propiedad antes de empezar una entrada de autos, una losa o un camino.",
                        "Para losas y bases comerciales, envíe los planos o una descripción del tamaño, el uso y el calendario. Los colados de verano se planean según el calor y las tormentas de la tarde, y cada fecha depende del pronóstico.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Los terrenos céntricos angostos de Atlanta suelen tener una entrada de una sola franja, y el reemplazo depende del acceso para el camión.",
                "sidewalks-walkways": "En las colonias antiguas de Atlanta es común ver caminos levantados por raíces, que necesitan base nueva y un trazo cuidadoso.",
                "patios": "Un patio trasero aprovecha un jardín pequeño cuando se diseña para lo que de verdad va a poner en él.",
                "concrete-slabs": "Las losas y bases comerciales en la ciudad se cimbran a escuadra y se hacen para la carga que van a soportar.",
                "stamped-colored-concrete": "El concreto estampado y de color puede darle a un patio o camino pequeño el aspecto de piedra o ladrillo.",
            },
            "faqs": [
                {
                    "q": "¿Cómo sé si necesito un permiso de la ciudad de Atlanta?",
                    "a": "Primero confirme que su propiedad está dentro de la ciudad de Atlanta, porque muchas direcciones de Atlanta están en otras ciudades o en zona no incorporada del condado. Luego pregunte a esa oficina qué necesita su proyecto.",
                },
                {
                    "q": "¿De verdad trabajan en Atlanta desde Dallas, GA?",
                    "a": "Sí. Atlanta está en nuestra lista de áreas de servicio. Es lo más al este que viajamos, así que mándenos la dirección desde el principio y platicamos el calendario.",
                },
                {
                    "q": "¿Pueden trabajar en un terreno con poco acceso?",
                    "a": "Muchas veces sí. Díganos qué tan ancho es el acceso y mándenos fotos. Los pasillos angostos y las entradas estrechas cambian la forma de colocar el concreto, y lo planeamos antes del colado.",
                },
            ],
        },
    },
]
